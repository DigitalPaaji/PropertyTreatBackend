
import express from "express";

import {
  getContact,
  getAdminContact,
  updateContact,
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} from "../controllers/contactController.js";

import { requireAdmin } from "../middleware/requireAdmin.js";

const router = express.Router();

// Public routes
router.get("/", getContact);
router.post("/enquiries", createEnquiry);

// Admin settings
router.get("/admin", requireAdmin, getAdminContact);
router.put("/admin", requireAdmin, updateContact);

// Admin enquiries
router.get("/admin/enquiries", requireAdmin, getEnquiries);

router.patch(
  "/admin/enquiries/:id",
  requireAdmin,
  updateEnquiryStatus
);

router.delete(
  "/admin/enquiries/:id",
  requireAdmin,
  deleteEnquiry
);

export default router;
