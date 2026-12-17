
import express from "express";
import {
  getAdminHomepage,
  updateHomepage,
} from "../controllers/homepageController.js";

import { requireAdmin } from "../middleware/requireAdmin.js";

const router = express.Router();

router.get("/", requireAdmin, getAdminHomepage);
router.put("/", requireAdmin, updateHomepage);

export default router;
