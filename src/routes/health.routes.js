import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "PaperHub API is running 🚀",
  });
});

export default router;