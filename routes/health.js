import express from "express";

const router = express.Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: process.env.OFFICIAL_EMAIL,
  });
});

export default router;