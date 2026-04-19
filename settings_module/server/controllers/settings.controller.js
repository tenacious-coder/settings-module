import {
  getUserSettingsService,
  updateUserSettingService,
  softDeleteUserService,
} from "../services/settings.service.js";

import {
  validateUserId,
  validateSetting,
} from "../utils/validate.js";

export const getUserSettingsController = async (req, res, next) => {
  try {
    const pathUserId = validateUserId(req.params.userId);
    const authenticatedUserId = req.user?.userId;

    if (!authenticatedUserId) {
      const error = new Error("Unauthorized");
      error.status = 401;
      throw error;
    }

    if (pathUserId !== authenticatedUserId && req.user.role !== "admin") {
      const error = new Error("Forbidden");
      error.status = 403;
      throw error;
    }

    const settings = await getUserSettingsService(pathUserId);

    res.json({
      success: true,
      data: settings,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserSettingController = async (req, res, next) => {
  try {
    const pathUserId = validateUserId(req.params.userId);
    const authenticatedUserId = req.user?.userId;

    if (!authenticatedUserId) {
      const error = new Error("Unauthorized");
      error.status = 401;
      throw error;
    }

    if (pathUserId !== authenticatedUserId && req.user.role !== "admin") {
      const error = new Error("Forbidden");
      error.status = 403;
      throw error;
    }

    const { setting_key, setting_value } = req.body;

    validateSetting(setting_key, setting_value);

    const updated = await updateUserSettingService(
      pathUserId,
      setting_key,
      setting_value
    );

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const softDeleteUserController = async (req, res, next) => {
  try {
    const pathUserId = validateUserId(req.params.userId);
    const authenticatedUserId = req.user?.userId;

    if (!authenticatedUserId) {
      const error = new Error("Unauthorized");
      error.status = 401;
      throw error;
    }

    if (pathUserId !== authenticatedUserId && req.user.role !== "admin") {
      const error = new Error("Forbidden");
      error.status = 403;
      throw error;
    }

    await softDeleteUserService(pathUserId);

    res.json({
      success: true,
      message: "Account deactivated successfully",
    });
  } catch (error) {
    next(error);
  }
};

