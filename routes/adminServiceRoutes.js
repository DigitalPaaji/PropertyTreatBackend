
import express from "express";

import { requireAdmin } from "../middleware/requireAdmin.js";

import {
  getAdminServices,
  createAdminService,
  updateAdminService,
  deleteAdminService,
} from "../controllers/adminServiceController.js";

const router = express.Router();

// All routes require admin authentication.
router.use(requireAdmin);

router.get("/", getAdminServices);
router.post("/", createAdminService);
router.put("/:id", updateAdminService);
router.delete("/:id", deleteAdminService);

export default router;
