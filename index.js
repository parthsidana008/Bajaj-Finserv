import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import bfhlRoutes from "./routes/bfhl.js";
import healthRoutes from "./routes/health.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10kb" }));

app.use("/", bfhlRoutes);
app.use("/", healthRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);

  const statusCode = err.status || 500;

  res.status(statusCode).json({
    is_success: false,
    official_email: process.env.OFFICIAL_EMAIL,
    message: err.message || "Something went wrong",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});