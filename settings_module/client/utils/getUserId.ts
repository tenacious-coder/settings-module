export const getUserId = (): number | null => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("userId");

    if (stored && !isNaN(Number(stored))) {
      return Number(stored);
    }
  }

  // ❌ No fallback (security fix)
  return null;
};