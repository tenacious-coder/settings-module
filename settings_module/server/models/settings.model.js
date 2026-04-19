import prisma from "../utils/prisma.js";

export const findUserSettings = (userId) => {
  return prisma.user_settings.findMany({
    where: { user_id: userId },
    orderBy: { setting_key: "asc" },
  });
};

export const findUserSetting = (userId, setting_key) => {
  return prisma.user_settings.findFirst({
    where: {
      user_id: userId,
      setting_key,
    },
  });
};

export const updateUserSettingDB = (userId, setting_key, setting_value) => {
  return prisma.user_settings.updateMany({
    where: {
      user_id: userId,
      setting_key,
    },
    data: {
      setting_value: String(setting_value),
    },
  });
};

export const deactivateUserDB = (userId) => {
  return prisma.users.update({
    where: { user_id: userId },
    data: { status: "INACTIVE" },
  });
};