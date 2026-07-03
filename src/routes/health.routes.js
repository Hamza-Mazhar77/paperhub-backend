import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PaperHub API is running 🚀",
  });
});

export default router;