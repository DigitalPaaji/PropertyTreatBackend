import express from "express";
import {
  getAbout,
  getAdminAbout,
  updateAbout,
} from "../controllers/aboutController.js";

import { requireAdmin } from "../middleware/requireAdmin.js";

const router = express.Router();

// Public
router.get("/", getAbout);

// Admin
router.get("/admin", requireAdmin, getAdminAbout);
router.put("/admin", requireAdmin, updateAbout);

export default router;