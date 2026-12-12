
import axios from "axios";

// ==========================================
// API CONFIGURATION
// ==========================================

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:8000/api"
).replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Separate client prevents refresh requests from
// triggering the main response interceptor.
const refreshClient = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ==========================================
// ACCESS TOKEN MANAGEMENT
// ==========================================

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token || null;
};

export const getAccessToken = () => accessToken;

export const clearAccessToken = () => {
  accessToken = null;
};

// ==========================================
// ERROR NORMALIZATION
// ==========================================

const normalizeError = (error) => {
  if (error.response) {
    return {
      success: false,
      message:
        error.response.data?.message ||
        error.response.data?.error ||
        error.message ||
        "An unexpected API error occurred.",
      status: error.response.status,
      data: error.response.data,
    };
  }

  return {
    success: false,
    message:
      error.code === "ECONNABORTED"
        ? "The server request timed out."
        : error.message === "Network Error"
          ? "Unable to connect to the server."
          : error.message || "Server connection failed.",
    status: null,
    data: null,
  };
};

// ==========================================
// REQUEST INTERCEPTOR
// ==========================================

api.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers = config.headers || {};

      config.headers.Authorization =
        `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// REFRESH TOKEN MANAGEMENT
// ==========================================

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });

  failedQueue = [];
};

// ==========================================
// GET NEW ACCESS TOKEN
// ==========================================

const getNewAccessToken = async () => {
  try {
    const response = await refreshClient.post(
      "/auth/refresh",
      {},
      {
        withCredentials: true,
      }
    );

    const result = response.data?.data ?? response.data;
    const token = result?.accessToken;

    if (!token) {
      throw new Error(
        "Refresh endpoint did not return an access token."
      );
    }

    setAccessToken(token);

    return token;
  } catch (error) {
    console.error(
      "[TOKEN REFRESH ERROR]",
      error.response?.data || error.message
    );

    throw error;
  }
};

// ==========================================
// AUTH ENDPOINT DETECTION
// ==========================================

const isAuthEndpoint = (url = "") => {
  return /\/auth\/(login|register|refresh|logout|find-account|send-otp|verify-otp|change-password)(?:\?|$)/i.test(
    url
  );
};

// ==========================================
// RESPONSE INTERCEPTOR
// ==========================================

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!error.response) {
      return Promise.reject(normalizeError(error));
    }

    // Only handle unauthorized responses.
    if (
      error.response.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      isAuthEndpoint(originalRequest.url)
    ) {
      return Promise.reject(normalizeError(error));
    }

    // Wait if another request is already refreshing.
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          originalRequest.headers =
            originalRequest.headers || {};

          originalRequest.headers.Authorization =
            `Bearer ${token}`;

          return api(originalRequest);
        })
        .catch((refreshError) => {
          return Promise.reject(refreshError);
        });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const newToken = await getNewAccessToken();

      processQueue(null, newToken);

      originalRequest.headers =
        originalRequest.headers || {};

      originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

      return api(originalRequest);

    } catch (refreshError) {
      processQueue(refreshError, null);

      clearAccessToken();

      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("auth:unauthorized")
        );
      }

      return Promise.reject(
        normalizeError(refreshError)
      );

    } finally {
      isRefreshing = false;
    }
  }
);

// ==========================================
// AUTHENTICATION API
// ==========================================

export const authAPI = {
  // REGISTER
  register: (
    full_name,
    email,
    password,
    phone = ""
  ) =>
    api.post("/auth/register", {
      full_name: String(full_name).trim(),
      email: String(email).trim().toLowerCase(),
      password: String(password),
      phone,
    }),

  // LOGIN
  login: (credentials) =>
    api.post("/auth/login", credentials),

  // LOGOUT
  logout: () =>
    api.post("/auth/logout", {}),

  // REFRESH
  refresh: () =>
    getNewAccessToken().then((accessToken) => ({
      data: {
        success: true,
        data: {
          accessToken,
        },
      },
    })),

  // CURRENT USER
  me: () =>
    api.get("/auth/me"),
};

export const hasSessionHint = () => {
  return localStorage.getItem("app_session_exists") === "true";
};

export const setSessionHint = () => {
  localStorage.setItem("app_session_exists", "true");
};

export const clearSessionHint = () => {
  localStorage.removeItem("app_session_exists");
};

// ==========================================
// PASSWORD RECOVERY API
// ==========================================

export const passwordRecoveryAPI = {
  findAccount: (email) =>
    api.post("/auth/find-account", {
      email: String(email).trim().toLowerCase(),
    }),

  sendOTP: (email) =>
    api.post("/auth/send-otp", {
      email: String(email).trim().toLowerCase(),
    }),

  verifyOTP: (email, otp) =>
    api.post("/auth/verify-otp", {
      email: String(email).trim().toLowerCase(),
      otp: String(otp).trim(),
    }),

  changePassword: (
    email,
    resetToken,
    newPassword,
    confirmPassword
  ) =>
    api.post("/auth/change-password", {
      email: String(email).trim().toLowerCase(),
      resetToken,
      newPassword,
      confirmPassword,
    }),
};

// ==========================================
// EXPORT API INSTANCE
// ==========================================

export default api;
