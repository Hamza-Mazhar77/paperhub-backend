import { Router } from "express";
import {
  createSubjectController,
  getSubjectsController,
} from "../controllers/subject.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";

const router = Router();

// Admin Only
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createSubjectController
);

// Public
router.get("/:semesterId", getSubjectsController);

export default router;