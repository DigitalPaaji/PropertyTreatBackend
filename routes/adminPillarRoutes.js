
import express from "express";

import { requireAdmin } from "../middleware/requireAdmin.js";

import {
  getAdminPillars,
  createAdminPillar,
  updateAdminPillar,
  deleteAdminPillar,
} from "../controllers/adminPillarController.js";

const router = express.Router();

router.use(requireAdmin);

router.get("/", getAdminPillars);
router.post("/", createAdminPillar);
router.put("/:id", updateAdminPillar);
router.delete("/:id", deleteAdminPillar);

export default router;
