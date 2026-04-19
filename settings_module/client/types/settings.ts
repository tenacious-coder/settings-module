export type SettingKey =
  | "language"
  | "email_notifications"
  | "promotional_emails"
  | "certificate_public_visibility"
  | "allow_certificate_sharing"
  | "profile_visibility"
  | "account_active";

export type SettingType = "STRING" | "BOOLEAN";

export type UserSetting = {
  setting_id: number;
  setting_key: SettingKey;   // FIXED
  setting_type: SettingType;
  setting_value: string;     // keep string (DB compatibility)
};