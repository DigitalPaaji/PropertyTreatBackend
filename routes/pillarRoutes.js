
import express from "express";
import { getPillars } from "../controllers/pillarController.js";

const router = express.Router();

router.get("/", getPillars);

export default router;
