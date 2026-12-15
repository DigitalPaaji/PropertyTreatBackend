import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { sendAdminOtp } from "../utils/sendAdminOtp.js";

const OTP_EXPIRY = 5 * 60 * 1000;
const OTP_COOLDOWN = 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
  maxAge: 8 * 60 * 60 * 1000,
};

const createOtp = () =>
  crypto.randomInt(100000, 1000000).toString();

const hashOtp = (otp) =>
  crypto.createHash("sha256").update(otp).digest("hex");

const createSession = (admin) =>
  jwt.sign(
    {
      sub: admin._id.toString(),
      role: "admin",
    },
    process.env.JWT_SECRET,
    { expiresIn: "8h" }
  );


const sendOtpToAdmin = async (admin, { enforceCooldown = false } = {}) => {
  const now = Date.now();

  // Apply cooldown only when explicitly resending an OTP.
  if (
    enforceCooldown &&
    admin.otpLastSentAt &&
    now - new Date(admin.otpLastSentAt).getTime() < OTP_COOLDOWN
  ) {
    const remaining = Math.ceil(
      (OTP_COOLDOWN -
        (now - new Date(admin.otpLastSentAt).getTime())) / 1000
    );

    const error = new Error(
      `Please wait ${remaining} seconds before requesting another code.`
    );

    error.statusCode = 429;
    throw error;
  }

  const otp = createOtp();

  // Preserve old values in case email delivery fails.
  const previous = {
    otpHash: admin.otpHash,
    otpExpiresAt: admin.otpExpiresAt,
    otpAttempts: admin.otpAttempts,
    otpLastSentAt: admin.otpLastSentAt,
  };

  admin.otpHash = hashOtp(otp);
  admin.otpExpiresAt = new Date(now + OTP_EXPIRY);
  admin.otpAttempts = 0;
  admin.otpLastSentAt = new Date(now);

  await admin.save();

  try {
    await sendAdminOtp(admin.email, otp);
  } catch (error) {
    admin.otpHash = previous.otpHash;
    admin.otpExpiresAt = previous.otpExpiresAt;
    admin.otpAttempts = previous.otpAttempts;
    admin.otpLastSentAt = previous.otpLastSentAt;

    await admin.save();

  console.error("Admin OTP email delivery failed:", {
  message: error.message,
  code: error.code,
  command: error.command,
  response: error.response,
  responseCode: error.responseCode,
});
    const mailError = new Error(
      "Unable to send verification email. Please check the mail configuration."
    );

    mailError.statusCode = 500;
    throw mailError;
  }
};


export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
      isActive: true,
    }).select("+password");

    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    await sendOtpToAdmin(admin, {
  enforceCooldown: false,
});

    return res.status(200).json({
      success: true,
      message: "Verification code sent to your registered email.",
      requiresOtp: true,
    });
  } catch (error) {
  console.error("Admin login error:", error.message);

  return res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Unable to process login.",
  });
}
};

export const verifyAdminOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (
      typeof email !== "string" ||
      typeof otp !== "string" ||
      !/^\d{6}$/.test(otp)
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid six-digit verification code.",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
      isActive: true,
    }).select("+otpHash");

    if (!admin || !admin.otpHash || !admin.otpExpiresAt) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired verification code.",
      });
    }

    if (admin.otpAttempts >= MAX_OTP_ATTEMPTS) {
      admin.otpHash = undefined;
      admin.otpExpiresAt = undefined;
      admin.otpAttempts = 0;
      await admin.save();

      return res.status(429).json({
        success: false,
        message: "Too many incorrect attempts. Please log in again.",
      });
    }

    if (admin.otpExpiresAt.getTime() < Date.now()) {
      admin.otpHash = undefined;
      admin.otpExpiresAt = undefined;
      await admin.save();

      return res.status(401).json({
        success: false,
        message: "Verification code expired. Please log in again.",
      });
    }

    const submittedHash = hashOtp(otp);

    if (submittedHash !== admin.otpHash) {
      admin.otpAttempts += 1;
      await admin.save();

      return res.status(401).json({
        success: false,
        message: "Incorrect verification code.",
      });
    }

    admin.otpHash = undefined;
    admin.otpExpiresAt = undefined;
    admin.otpAttempts = 0;
    admin.lastLoginAt = new Date();

    await admin.save();

    const token = createSession(admin);

    res.cookie("pt_admin_session", token, cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      admin: {
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to verify code.",
    });
  }
};

export const resendAdminOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email is required.",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
      isActive: true,
    });

    if (!admin) {
      return res.status(400).json({
        success: false,
        message: "Unable to resend verification code.",
      });
    }

await sendOtpToAdmin(admin, {
  enforceCooldown: true,
});

    return res.status(200).json({
      success: true,
      message: "A new verification code has been sent.",
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode === 429
        ? error.message
        : "Unable to resend verification code.",
    });
  }
};

export const adminLogout = (req, res) => {
  res.clearCookie("pt_admin_session", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
};

export const getAdminSession = async (req, res) => {
  return res.status(200).json({
    success: true,
    admin: {
      email: req.admin.email,
      role: req.admin.role,
    },
  });
};