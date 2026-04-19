import { tokenManager } from "../utils/tokenManager";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ||
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/settings$/, "") ||
  "http://localhost:4000/api";

const getAuthHeaders = () => {
  const token = tokenManager.getToken();
  if (!token) {
    throw new Error("No authentication token found");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

const parseResponseError = async (res: Response) => {
  try {
    const body = await res.json();
    return body?.message || res.statusText;
  } catch {
    return res.statusText;
  }
};

export const fetchSettings = async (userId: number) => {
  try {
    const res = await fetch(`${API_BASE}/settings/${userId}`, {
      headers: getAuthHeaders(),
    });

    if (res.status === 401) {
      tokenManager.clearToken();
      throw new Error("Your session has expired. Please log in again.");
    }

    if (res.status === 403) {
      throw new Error("You do not have permission to access this resource");
    }

    if (!res.ok) {
      throw new Error(await parseResponseError(res));
    }

    return res.json();
  } catch (error) {
    throw error;
  }
};

export const updateSetting = async (
  userId: number,
  setting_key: string,
  setting_value: string
) => {
  try {
    const res = await fetch(`${API_BASE}/settings/${userId}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify({ setting_key, setting_value }),
    });

    if (res.status === 401) {
      tokenManager.clearToken();
      throw new Error("Your session has expired. Please log in again.");
    }

    if (res.status === 403) {
      throw new Error("You do not have permission to update this resource");
    }

    if (!res.ok) {
      throw new Error(await parseResponseError(res));
    }
    return res.json();
  } catch (error) {
    throw error;
  }
};

export const deactivateAccount = async (userId: number) => {
  try {
    const res = await fetch(`${API_BASE}/settings/${userId}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    if (res.status === 401) {
      tokenManager.clearToken();
      throw new Error("Your session has expired. Please log in again.");
    }

    if (res.status === 403) {
      throw new Error("You do not have permission to deactivate this account");
    }

    if (!res.ok) {
      throw new Error(await parseResponseError(res));
    }
    return res.json();
  } catch (error) {
    throw error;
  }
};

