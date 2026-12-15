
import express from "express";
import { requireAdmin } from "../middleware/requireAdmin.js";

import {
  getAdminFooter,
  updateFooter,
} from "../controllers/footerController.js";

const router = express.Router();

router.use(requireAdmin);

router.get("/", getAdminFooter);
router.put("/", updateFooter);

export default router;
