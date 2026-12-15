
import express from "express";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { uploadImages } from "../middleware/upload.js";
import { uploadAdminImages } from "../controllers/uploadController.js";

const router = express.Router();

router.use(requireAdmin);

router.post(
  "/",
  uploadImages.array("images", 20),
  uploadAdminImages
);

export default router;
