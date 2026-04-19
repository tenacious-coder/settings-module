const TOKEN_KEY = "authToken";
const TOKEN_EXPIRY_KEY = "authTokenExpiry";

export const tokenManager = {
  /**
   * Save token to localStorage
   */
  setToken: (token: string, expiresIn: number) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEY, token);
      const expiryTime = Date.now() + expiresIn; // expiresIn should be in milliseconds
      localStorage.setItem(TOKEN_EXPIRY_KEY, expiryTime.toString());
    }
  },

  /**
   * Get token from localStorage
   */
  getToken: (): string | null => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem(TOKEN_KEY);
      return token;
    }
    return null;
  },

  /**
   * Check if token is expired
   */
  isTokenExpired: (): boolean => {
    if (typeof window !== "undefined") {
      const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);
      if (!expiry) return true;
      return Date.now() > parseInt(expiry, 10);
    }
    return true;
  },

  /**
   * Remove token from localStorage
   */
  clearToken: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(TOKEN_EXPIRY_KEY);
    }
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: (): boolean => {
    const token = tokenManager.getToken();
    return !!token && !tokenManager.isTokenExpired();
  },
};