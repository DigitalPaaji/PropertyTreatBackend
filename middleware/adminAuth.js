import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export const protectAdmin = async (req, res, next) => {
  try {
    const token = req.cookies?.pt_admin_session;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    if (decoded.role !== "admin" || !decoded.sub) {
      return res.status(401).json({
        success: false,
        message: "Invalid session.",
      });
    }

    const admin = await Admin.findOne({
      _id: decoded.sub,
      isActive: true,
    }).select("email role isActive");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Admin account is unavailable.",
      });
    }

    req.admin = admin;
    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Session expired. Please log in again.",
    });
  }
};
