const ALLOWED_SETTINGS = [
  "promotional_emails",
  "certificate_public_visibility",
  "email_notifications",
  "profile_visibility",
  "account_active",
];

export const validateUserId = (userId) => {
  const id = Number(userId);
  if (!id || isNaN(id)) {
    const error = new Error("Invalid userId");
    error.status = 400;
    throw error;
  }
  return id;
};

export const validateSetting = (setting_key, setting_value) => {
  if (!setting_key) {
    const error = new Error("setting_key is required");
    error.status = 400;
    throw error;
  }

  if (!ALLOWED_SETTINGS.includes(setting_key)) {
    const error = new Error("Invalid setting_key");
    error.status = 400;
    throw error;
  }

  if (setting_value === undefined || setting_value === null) {
    const error = new Error("setting_value is required");
    error.status = 400;
    throw error;
  }

  const normalizedValue = String(setting_value).toLowerCase();
  if (!["true", "false"].includes(normalizedValue)) {
    const error = new Error("setting_value must be a boolean string");
    error.status = 400;
    throw error;
  }
};