import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Verifying session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const roles = (user?.roles || []).map((role) =>
    String(role.role_code || role.code || role.role || "")
      .trim()
      .toUpperCase()
  );

  const isSuperAdmin =
    user?.is_superuser === true ||
    user?.is_staff === true ||
    roles.includes("SUPER_ADMIN") ||
    roles.includes("SUPERADMIN");

  // Superadmin can access all dashboards
  if (isSuperAdmin) {
    return children;
  }

  // Check allowed roles
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.some((role) => roles.includes(role.toUpperCase()))
  ) {
    return <Navigate to="/portal" replace />;
  }

  return children;
};

export default ProtectedRoute;