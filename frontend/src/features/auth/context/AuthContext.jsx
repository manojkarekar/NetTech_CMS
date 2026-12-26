import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  fetchMeRequest,
  loginRequest,
  logoutRequest,
  tokenStorage,
} from "../api/authApi";

const AuthContext = createContext(null);

export function getDefaultRouteForUser(user) {
  if (!user) return "/login";
  if (user.is_superuser) return "/superadmin/overview";

  const roleCodes = (user.roles || []).map((r) =>
    String(r?.role_code || r?.code || r?.role || r || "")
      .trim()
      .toUpperCase()
  );

  if (roleCodes.includes("SUPER_ADMIN") || roleCodes.includes("SUPERADMIN")) {
    return "/superadmin/overview";
  }
  if (roleCodes.includes("BRANCH_MANAGER")) return "/branch/dashboard";
  if (roleCodes.includes("HR")) return "/hr/overview";
  if (roleCodes.includes("TRAINER")) return "/trainer/overview";
  if (roleCodes.includes("STUDENT")) return "/student/overview";
  if (roleCodes.includes("SALES")) return "/sales/dashboard";
  if (roleCodes.includes("EMPLOYEE")) return "/employee/dashboard";
  return "/portal";
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => tokenStorage.getUser());
  const [isLoading, setIsLoading] = useState(() => Boolean(tokenStorage.getAccess()));

  const refreshUser = useCallback(async () => {
    if (!tokenStorage.getAccess()) {
      setUser(null);
      setIsLoading(false);
      return null;
    }
    try {
      const me = await fetchMeRequest();
      setUser(me);
      return me;
    } catch {
      tokenStorage.clear();
      setUser(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (tokenStorage.getAccess()) {
      refreshUser();
    } else {
      setIsLoading(false);
    }
  }, [refreshUser]);

  const login = useCallback(async ({ identifier, password }) => {
    const data = await loginRequest({ identifier, password });
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    await logoutRequest();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user && tokenStorage.getAccess()),
        isLoading,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}