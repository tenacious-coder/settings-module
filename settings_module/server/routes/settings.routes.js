import express from "express";
import {
  getUserSettingsController,
  updateUserSettingController,
  softDeleteUserController,
} from "../controllers/settings.controller.js";
import { authMiddleware, ownershipCheckMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// GET settings - requires auth + ownership check
router.get("/:userId", ownershipCheckMiddleware, getUserSettingsController);

// PUT (update) settings - requires auth + ownership check
router.put("/:userId", ownershipCheckMiddleware, updateUserSettingController);

// DELETE (deactivate) - requires auth + ownership check
router.delete("/:userId", ownershipCheckMiddleware, softDeleteUserController);

export default router;