import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
        Verifying session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && !user?.is_superuser) {
    const userRoleCodes = (user?.roles || []).map((r) => r.role_code);
    const hasAccess = allowedRoles.some((code) => userRoleCodes.includes(code));
    if (!hasAccess) {
      return <Navigate to="/portal" replace />;
    }
  }

  return children;
};
