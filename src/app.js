import express from "express";
import apiRoutes from "./routes/index.js";

const app = express();

// Middleware
app.use(express.json());

// API Routes
app.use("/api/v1", apiRoutes);

export default app;