import { Router } from "express";
import {
  createCollege,
  getAllColleges,
} from "../controllers/college.controller.js";

const router = Router();

router.post("/", createCollege);
router.get("/", getAllColleges);

export default router;