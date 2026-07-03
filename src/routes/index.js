import { Router } from "express";
import healthRoutes from "./health.routes.js";
import authRoutes from "./auth.routes.js";
import collegeRoutes from "./college.routes.js";
import programRoutes from "./program.routes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/colleges", collegeRoutes);
router.use("/programs", programRoutes);

export default router;