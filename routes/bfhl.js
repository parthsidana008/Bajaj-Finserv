import express from "express";
import {
  generateFibonacci,
  filterPrimes,
  calculateLCM,
  calculateHCF,
} from "../utils/index.js";

import askGemini from "../utils/gemini.js";

const router = express.Router();

router.post("/bfhl", async (req, res, next) => {
  try {
    const payload = req.body;

    if (!payload || typeof payload !== "object") {
      const err = new Error("Request body must be JSON");
      err.status = 400;
      throw err;
    }

    const keys = Object.keys(payload);

    if (keys.length !== 1) {
      const err = new Error("Exactly one key must be provided");
      err.status = 400;
      throw err;
    }

    const key = keys[0];
    const value = payload[key];

    let data;

    switch (key) {
      case "fibonacci": {
        if (!Number.isInteger(value) || value <= 0 || value > 1000) {
          const err = new Error("fibonacci must be an integer between 1 and 1000");
          err.status = 400;
          throw err;
        }
        data = generateFibonacci(value);
        break;
      }

      case "prime": {
        if (
          !Array.isArray(value) ||
          value.some((n) => !Number.isInteger(n) || n < 0)
        ) {
          const err = new Error("prime must be an array of positive integers");
          err.status = 400;
          throw err;
        }
        data = filterPrimes(value);
        break;
      }

      case "lcm": {
        if (
          !Array.isArray(value) ||
          value.length === 0 ||
          value.some((n) => !Number.isInteger(n) || n <= 0)
        ) {
          const err = new Error("lcm must be a non-empty array of positive integers");
          err.status = 400;
          throw err;
        }
        data = calculateLCM(value);
        break;
      }

      case "hcf": {
        if (
          !Array.isArray(value) ||
          value.length === 0 ||
          value.some((n) => !Number.isInteger(n) || n <= 0)
        ) {
          const err = new Error("hcf must be a non-empty array of positive integers");
          err.status = 400;
          throw err;
        }
        data = calculateHCF(value);
        break;
      }

      case "AI": {
        if (
          typeof value !== "string" ||
          value.trim().length === 0 ||
          value.length > 300
        ) {
          const err = new Error("AI must be a non-empty string under 300 characters");
          err.status = 400;
          throw err;
        }

        data = await askGemini(value);
        break;
      }

      default: {
        const err = new Error("Unsupported key");
        err.status = 400;
        throw err;
      }
    }

    res.status(200).json({
      is_success: true,
      official_email: process.env.OFFICIAL_EMAIL,
      data,
    });
  } catch (error) {
    next(error);
  }
});

export default router;