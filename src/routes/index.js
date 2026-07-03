import { Router } from "express";
import healthRoutes from "./health.routes.js";
import authRoutes from "./auth.routes.js";
import collegeRoutes from "./college.routes.js";
import programRoutes from "./program.routes.js";
import semesterRoutes from "./semester.routes.js";
import subjectRoutes from "./subject.routes.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/colleges", collegeRoutes);
router.use("/programs", programRoutes);
router.use("/semesters", semesterRoutes);
router.use("/subjects", subjectRoutes);
router.get(
  "/admin-test",
  authMiddleware,
  adminMiddleware,
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Admin!",
    });
  }
);

export default router;