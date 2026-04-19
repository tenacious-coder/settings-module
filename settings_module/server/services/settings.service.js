import {
  findUserSettings,
  findUserSetting,
  updateUserSettingDB,
  deactivateUserDB,
} from "../models/settings.model.js";

export const getUserSettingsService = async (userId) => {
  const settings = await findUserSettings(userId);

  return settings || [];
};

export const updateUserSettingService = async (
  userId,
  setting_key,
  setting_value
) => {
  const result = await updateUserSettingDB(
    userId,
    setting_key,
    setting_value
  );

  if (result.count === 0) {
    const error = new Error("Setting not found");
    error.status = 404;
    throw error;
  }

  const updated = await findUserSetting(userId, setting_key);
  return updated || {
    user_id: userId,
    setting_key,
    setting_value: String(setting_value),
  };
};

export const softDeleteUserService = async (userId) => {
  return await deactivateUserDB(userId);
};