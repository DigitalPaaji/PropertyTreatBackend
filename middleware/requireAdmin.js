
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export const requireAdmin = async (req, res, next) => {
  try {
    const token = req.cookies?.pt_admin_session;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Admin authentication required.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin" || !decoded.sub) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin session.",
      });
    }

    const admin = await Admin.findById(decoded.sub);

    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        message: "Admin account is inactive or unavailable.",
      });
    }

    req.admin = admin;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Your admin session is invalid or expired. Please log in again.",
    });
  }
};
