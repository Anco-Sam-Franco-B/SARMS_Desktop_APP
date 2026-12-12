
import {
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";

import { useNavigate, useLocation } from "react-router-dom";

import { AuthContext } from "./auth-context";

import {
  authAPI,
  setAccessToken,
  clearAccessToken,
  hasSessionHint,
  setSessionHint,
  clearSessionHint,
} from "../services/api";

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message ||
  error.message ||
  fallback;

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState(null);

  const mountedRef = useRef(false);
  const initializationRef = useRef(null);
  const logoutRef = useRef(false);
  const loginRedirectRef = useRef(false);

  // ==========================================
  // LOGIN
  // ==========================================

  const login = useCallback(
    async (email, password, rememberMe = false) => {
      setAuthError(null);
      logoutRef.current = false;

      try {
        const response = await authAPI.login({
          email: email.trim().toLowerCase(),
          password,
          rememberMe,
        });

        const result =
          response.data?.data ?? response.data;

        if (!result?.accessToken || !result?.user) {
          throw new Error("Invalid login response from server.");
        }

        // Save access token and session indicator.
        setAccessToken(result.accessToken);
        setSessionHint();

        // Update authentication state.
        setUser(result.user);

        setIsAuthenticated(true);
        setLoading(false);
        setAuthError(null);

        // Mark that login succeeded and redirect.
        loginRedirectRef.current = true;

        navigate("/dashboard", { replace: true });

        return result.user;

      } catch (error) {
        clearAccessToken();
        clearSessionHint();

        setUser(null);
        setIsAuthenticated(false);

        const message = getErrorMessage(
          error,
          "Login failed."
        );

        setAuthError(message);

        throw error;
      }
    },
    [navigate]
  );

  // ==========================================
  // AUTOMATIC REDIRECT AFTER LOGIN
  // ==========================================

  useEffect(() => {
    if (
      isAuthenticated &&
      loginRedirectRef.current &&
      location.pathname !== "/dashboard"
    ) {
      loginRedirectRef.current = false;

      navigate("/dashboard", { replace: true });
    }

    if (location.pathname === "/dashboard") {
      loginRedirectRef.current = false;
    }
  }, [isAuthenticated, location.pathname, navigate]);

  // ==========================================
  // REGISTER
  // ==========================================

  const register = useCallback(
    async (full_name, email, password, phone = "") => {
      setAuthError(null);

      try {
        const response = await authAPI.register({
          full_name,
          email: email.trim().toLowerCase(),
          password,
          phone,
        });

        return (
          response.data?.data?.user ||
          response.data?.data
        );

      } catch (error) {
        const message = getErrorMessage(
          error,
          "Registration failed."
        );

        setAuthError(message);
        throw error;
      }
    },
    []
  );

  // ==========================================
  // LOGOUT
  // ==========================================

  const logout = useCallback(async () => {
    logoutRef.current = true;
    loginRedirectRef.current = false;

    clearAccessToken();
    clearSessionHint();

    try {
      await authAPI.logout();
    } catch (error) {
      console.error(
        "[AUTH] Logout request failed:",
        getErrorMessage(error, "Logout failed.")
      );
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      setAuthError(null); 
      setLoading(false);

      navigate("/", { replace: true });
    }
  }, [navigate]);

  // ==========================================
  // GET CURRENT USER
  // ==========================================

  const fetchCurrentUser = useCallback(async () => {
    const response = await authAPI.me();

    const currentUser =
      response.data?.data?.user ||
      response.data?.data;

    if (!currentUser) {
      throw new Error("Unable to retrieve current user.");
    }

    setUser(currentUser);
    setIsAuthenticated(true);

    return currentUser;
  }, []);

  // ==========================================
  // RESTORE SESSION
  // ==========================================

  const initializeAuth = useCallback(async () => {
    // Do not attempt refresh before the first successful login.
    if (!hasSessionHint()) {
      clearAccessToken();

      setUser(null);
      setIsAuthenticated(false);
      setLoading(false);

      return;
    }

    try {
      const response = await authAPI.refresh();

      const result =
        response.data?.data ?? response.data;

      if (!result?.accessToken) {
        throw new Error("Invalid refresh response.");
      }

      setAccessToken(result.accessToken);

      await fetchCurrentUser();

    } catch (error) {
      clearAccessToken();

      const status = error.response?.status ?? error.status;

      if (status === 401) {
        clearSessionHint();
      }

      setUser(null);
      setIsAuthenticated(false);

      if (status !== 401) {
        console.error(
          "[AUTH] Session restoration failed:",
          getErrorMessage(error, "Session restoration failed.")
        );
      }

    } finally {
      setLoading(false);
    }
  }, [fetchCurrentUser]);

  // ==========================================
  // INITIALIZE AUTHENTICATION
  // ==========================================

  useEffect(() => {
    mountedRef.current = true;

    if (!initializationRef.current) {
      initializationRef.current = initializeAuth();
    }

    return () => {
      mountedRef.current = false;
    };
  }, [initializeAuth]);

  // ==========================================
  // HANDLE EXPIRED SESSION
  // ==========================================

  useEffect(() => {
    const handleUnauthorized = () => {
      if (logoutRef.current) return;

      clearAccessToken();
      clearSessionHint();

      loginRedirectRef.current = false;

      setUser(null);
      setIsAuthenticated(false);
      setLoading(false);

      setAuthError(
        "Your session has expired. Please log in again."
      );

      navigate("/", { replace: true });
    };

    window.addEventListener(
      "auth:unauthorized",
      handleUnauthorized
    );

    return () => {
      window.removeEventListener(
        "auth:unauthorized",
        handleUnauthorized
      );
    };
  }, [navigate]);

  // ==========================================
  // ROLE CHECK
  // ==========================================

  const hasRole = useCallback(
    (role) =>
      user?.roles?.some(
        (item) => item.name === role
      ) || false,
    [user]
  );

  // ==========================================
  // PERMISSION CHECK
  // ==========================================

  const hasPermission = useCallback(
    (permission) =>
      user?.permissions?.includes(permission) || false,
    [user]
  );

  // ==========================================
  // MULTIPLE ROLE CHECK
  // ==========================================

  const hasAnyRole = useCallback(
    (roles = []) =>
      roles.some((role) => hasRole(role)),
    [hasRole]
  );

  // ==========================================
  // MULTIPLE PERMISSION CHECK
  // ==========================================

  const hasAnyPermission = useCallback(
    (permissions = []) =>
      permissions.some((permission) =>
        hasPermission(permission)
      ),
    [hasPermission]
  );

  // ==========================================
  // ALL PERMISSIONS CHECK
  // ==========================================

  const hasAllPermissions = useCallback(
    (permissions = []) =>
      permissions.every((permission) =>
        hasPermission(permission)
      ),
    [hasPermission]
  );

  // ==========================================
  // AUTH CONTEXT VALUE
  // ==========================================

  const value = {
    user,
    loading,
    isAuthenticated,
    authError,

    login,
    register,
    logout,
    fetchCurrentUser,

    hasRole,
    hasAnyRole,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,

    roles: user?.roles || [],
    permissions: user?.permissions || [],
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};


export default AuthContext;
