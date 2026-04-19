import { tokenManager } from "../utils/tokenManager";

const rawApiBase = process.env.NEXT_PUBLIC_API_BASE || process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/settings";
const API_BASE = rawApiBase.replace(/[\s;]+$/, "").replace(/\/settings$/, "").replace(/\/$/, "");

export const authService = {
  /**
   * Generate JWT token for user (call after successful login)
   */
  login: async (userId: number, role: string = "user") => {
    try {
      const res = await fetch(`${API_BASE}/auth/generate-token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role }),
      });

      if (!res.ok) {
        throw new Error("Failed to generate authentication token");
      }

      const data = await res.json();

      if (data.success && data.token) {
        tokenManager.setToken(data.token, data.expiresIn);
        return data;
      } else {
        throw new Error("Invalid response from auth server");
      }
    } catch (error) {
      throw error;
    }
  },

  logout: () => {
    tokenManager.clearToken();
  },

  isAuthenticated: (): boolean => {
    return tokenManager.isAuthenticated();
  },

  getToken: (): string | null => {
    return tokenManager.getToken();
  },
};