import { Router } from "express";
import { getSemesters } from "../controllers/semester.controller.js";

const router = Router();

router.get("/:programId", getSemesters);

export default router;