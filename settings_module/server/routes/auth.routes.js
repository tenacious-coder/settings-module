import express from "express";
import jwt from "jsonwebtoken";
import { validateUserId } from "../utils/validate.js";

const router = express.Router();

// This endpoint generates a JWT token (called after user login)
export const generateToken = (req, res, next) => {
  try {
    const { userId, role = "user" } = req.body;

    // Validate input
    if (!userId) {
      const error = new Error("userId is required");
      error.status = 400;
      throw error;
    }

    const token = jwt.sign(
      { userId, role },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: "7d" } // Token valid for 7 days
    );

    res.json({
      success: true,
      token,
      userId,
      expiresIn: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
    });
  } catch (error) {
    next(error);
  }
};

router.post("/generate-token", generateToken);

export default router;