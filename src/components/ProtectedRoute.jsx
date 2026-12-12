
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuth } from "../context/useAuth";

// ==========================================
// LOADING SCREEN
// ==========================================

const AuthLoading = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />

      <p className="text-sm font-medium text-slate-500">
        Verifying your session...
      </p>
    </div>
  </div>
);

// ==========================================
// ACCESS DENIED
// ==========================================

const AccessDenied = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
    <div className="max-w-md text-center">
      <div className="w-20 h-20 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-6">
        <span className="text-4xl font-bold">403</span>
      </div>

      <h1 className="text-2xl font-bold text-slate-900">
        Access Denied
      </h1>

      <p className="mt-3 text-slate-500 leading-relaxed">
        You do not have permission to access this page.
        Contact your school administrator if you believe
        this is an error.
      </p>

      <button
        onClick={() => window.history.back()}
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition"
      >
        Go Back
      </button>
    </div>
  </div>
);

// ==========================================
// PROTECTED ROUTE
// ==========================================

const ProtectedRoute = ({
  children,
  allowedRoles = [],
  requiredPermissions = [],
  requireAllPermissions = false,
}) => {
  const {
    user,
    loading,
    isAuthenticated,
    hasAnyRole,
    hasPermission,
  } = useAuth();

  const location = useLocation();

  // Wait for authentication initialization.
  if (loading) {
    return <AuthLoading />;
  }

  // Require authentication.
  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/"
        state={{ from: location }}
        replace
      />
    );
  }

  // Role authorization.
  if (
    allowedRoles.length > 0 &&
    !hasAnyRole(allowedRoles)
  ) {
    return <AccessDenied />;
  }

  // Permission authorization.
  if (requiredPermissions.length > 0) {
    const hasAccess = requireAllPermissions
      ? requiredPermissions.every(hasPermission)
      : requiredPermissions.some(hasPermission);

    if (!hasAccess) {
      return <AccessDenied />;
    }
  }

  // Render nested routes or direct children.
  return children || <Outlet />;
};

export default ProtectedRoute;
