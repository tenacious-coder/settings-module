import { useEffect, useState } from "react";
import { fetchSettings, updateSetting, deactivateAccount } from "../services/settingsService";
import { getUserId } from "../utils/getUserId";
import { UserSetting, SettingKey } from "../types/settings";
import { authService } from "../services/authService";

export const useSettings = () => {
  const [settings, setSettings] = useState<UserSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingKeys, setLoadingKeys] = useState<string[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const userId = getUserId();

  useEffect(() => {
    const initialize = async () => {
      if (!userId) {
        setError("User not authenticated");
        setLoading(false);
        return;
      }

      if (!authService.isAuthenticated()) {
        try {
          await authService.login(userId);
        } catch (err: unknown) {
          if (err instanceof Error) {
            setError(err.message);
          } else {
            setError("Unable to initialize authentication.");
          }
          setLoading(false);
          return;
        }
      }

      setIsAuthenticated(true);

      try {
        setLoading(true);
        setError(null);
        const res = await fetchSettings(userId);

        if (!res || !res.data) {
          throw new Error("Invalid response from server");
        }

        setSettings(res.data);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    initialize();
  }, [userId]);

  const toggleSetting = async (key: SettingKey) => {
    if (!userId || !isAuthenticated) {
      setError("User not authenticated");
      return;
    }

    const current = settings.find((s) => s.setting_key === key);
    if (!current) return;

    if (current.setting_type !== "BOOLEAN") {
      console.warn(`Cannot toggle non-boolean setting: ${key}`);
      return;
    }

    const newValue = current.setting_value === "true" ? "false" : "true";

    try {
      setError(null);
      setLoadingKeys((prev) => [...prev, key]);
      await updateSetting(userId, key, newValue);

      setSettings(
        settings.map((s) =>
          s.setting_key === key ? { ...s, setting_value: newValue } : s
        )
      );
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to update setting");
      }
    } finally {
      setLoadingKeys((prev) => prev.filter((k) => k !== key));
    }
  };

  const deactivate = async () => {
    if (!userId || !isAuthenticated) {
      setError("User not authenticated");
      return;
    }

    try {
      setError(null);
      setLoading(true);
      await deactivateAccount(userId);
      authService.logout();
      // Redirect to login or home page after successful deactivation
      window.location.href = "/login";
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to deactivate account");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    settings,
    loading,
    error,
    loadingKeys,
    isAuthenticated,
    toggleSetting,
    deactivate,
  };
};