import express from "express";
import {
  getAbout,
  getAdminAbout,
  updateAbout,
} from "../controllers/aboutController.js";

import { protectAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

// Public
router.get("/", getAbout);

// Admin
router.get("/admin", protectAdmin, getAdminAbout);
router.put("/admin", protectAdmin, updateAbout);

export default router;