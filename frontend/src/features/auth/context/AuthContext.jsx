import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  fetchMeRequest,
  loginRequest,
  logoutRequest,
  tokenStorage,
} from "../api/authApi";

const AuthContext = createContext(null);

const ROLE_ROUTES = [
  { roles: ["SUPER_ADMIN", "SUPERADMIN"], path: "/superadmin/overview" },
  { roles: ["BRANCH_MANAGER"], path: "/branch-manager/overview" },
  { roles: ["HR"], path: "/hr/overview" },
  { roles: ["TRAINER"], path: "/trainer/overview" },
  { roles: ["STUDENT"], path: "/student/overview" },
  { roles: ["SALES"], path: "/sales/dashboard" },
  { roles: ["EMPLOYEE"], path: "/employee/dashboard" },
];

function normalizeRoleCode(value) {
  return String(value || "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
}

export function getRoleCodes(user) {
  if (!user) return [];

  const rawRoles = Array.isArray(user.roles)
    ? user.roles
    : user.role
      ? [user.role]
      : [];

  return rawRoles
    .map((r) => {
      if (typeof r === "string") return normalizeRoleCode(r);
      return normalizeRoleCode(
        r?.role_code ||
          r?.code ||
          r?.role ||
          r?.slug ||
          r?.role_name ||
          r?.name ||
          r?.title ||
          r?.label ||
          ""
      );
    })
    .filter(Boolean);
}

export function getDefaultRouteForUser(user) {
  if (!user) return "/login";
  if (user.is_superuser) return "/superadmin/overview";

  const roleSet = new Set(getRoleCodes(user));
  for (const entry of ROLE_ROUTES) {
    if (entry.roles.some((code) => roleSet.has(code))) {
      return entry.path;
    }
  }
  return "/portal";
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => tokenStorage.getUser());
  const [hasToken, setHasToken] = useState(() => Boolean(tokenStorage.getAccess()));
  const [isLoading, setIsLoading] = useState(() => Boolean(tokenStorage.getAccess()));

  const requestSeqRef = useRef(0);

  const refreshUser = useCallback(async () => {
    const reqId = ++requestSeqRef.current;

    if (!tokenStorage.getAccess()) {
      if (reqId === requestSeqRef.current) {
        setHasToken(false);
        setUser(null);
        setIsLoading(false);
      }
      return null;
    }

    setIsLoading(true);
    try {
      const me = await fetchMeRequest();
      if (reqId !== requestSeqRef.current) return me;
      setHasToken(Boolean(tokenStorage.getAccess()));
      setUser(me);
      return me;
    } catch {
      if (reqId !== requestSeqRef.current) return null;
      tokenStorage.clear();
      setHasToken(false);
      setUser(null);
      return null;
    } finally {
      if (reqId === requestSeqRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (tokenStorage.getAccess()) {
      refreshUser();
    } else {
      setHasToken(false);
      setUser(null);
      setIsLoading(false);
    }
  }, [refreshUser]);

  const login = useCallback(async ({ identifier, password }) => {
    const reqId = ++requestSeqRef.current;
    setIsLoading(true);
    try {
      const data = await loginRequest({ identifier, password });
      if (reqId !== requestSeqRef.current) return data.user;
      setHasToken(Boolean(tokenStorage.getAccess()));
      setUser(data.user);
      return data.user;
    } finally {
      if (reqId === requestSeqRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  const logout = useCallback(async () => {
    requestSeqRef.current += 1;
    try {
      await logoutRequest();
    } finally {
      tokenStorage.clear();
      setHasToken(false);
      setUser(null);
      setIsLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user && hasToken),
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