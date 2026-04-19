"use client";

import { useSettings } from "../../hooks/useSettings";
import ToggleRow from "../../components/ToggleRow";
import SettingSection from "../../components/SettingSection";
import Loader from "../../components/Loader";

export default function SettingsPage() {
  const { settings, loading, error, toggleSetting, deactivate } = useSettings();

  if (loading) return <Loader />;
  if (error) return <div>Error: {error}</div>;

  const getValue = (key: string) =>
    settings.find((s) => s.setting_key === key)?.setting_value === "true";

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-semibold text-center mb-8">Settings</h1>

      {/* LANGUAGE */}
      <SettingSection>
        <div className="flex justify-between items-center">
          <div>
            <p className="font-medium">Language</p>
            <p className="text-sm text-gray-500">
              Select your preferred language.
            </p>
          </div>

          <select className="border rounded-md px-3 py-1 text-sm" >
            <option>English</option>
          </select>
        </div>
      </SettingSection>

      {/* SETTINGS */}
      <SettingSection>
        <ToggleRow
          label="Promotional Emails"
          description="Receive promotional updates and offers."
          value={getValue("promotional_emails")}
          onToggle={() => toggleSetting("promotional_emails")}
        />

        <ToggleRow
          label="Display Certification"
          description="Show your certifications on the website."
          value={getValue("certificate_public_visibility")}
          onToggle={() => toggleSetting("certificate_public_visibility")}
        />

        <ToggleRow
          label="Email Notifications"
          description="Get notifications about account activity."
          value={getValue("email_notifications")}
          onToggle={() => toggleSetting("email_notifications")}
        />

        <ToggleRow
          label="Profile Visibility"
          description="Control who can view your profile."
          value={getValue("profile_visibility")}
          onToggle={() => toggleSetting("profile_visibility")}
        />
      </SettingSection>

      {/* DANGER ZONE */}
      <SettingSection>
        <ToggleRow
          label="Deactivate Account"
          description="Disable your account access."
          value={!getValue("account_active")}
          onToggle={deactivate}
          danger
        />
      </SettingSection>
    </div>
  );
}