import express from "express";
import rateLimit from "express-rate-limit";

import {
  adminLogin,
  verifyAdminOtp,
  resendAdminOtp,
  adminLogout,
  getAdminSession,
} from "../controllers/adminAuthController.js";

import { protectAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many verification attempts. Please try again later.",
  },
});

router.post("/login", loginLimiter, adminLogin);
router.post("/verify-otp", otpLimiter, verifyAdminOtp);
router.post("/resend-otp", otpLimiter, resendAdminOtp);

router.post("/logout", protectAdmin, adminLogout);
router.get("/me", protectAdmin, getAdminSession);

export default router;
