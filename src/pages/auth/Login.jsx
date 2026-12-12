
import React, { useState } from "react";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import AppVersion from "../../components/AppVersion";
import { useToast } from "../../context/useToast";
import LOGO from '../../assets/logo.png'
import { useAuth } from "../../context/useAuth";

function Login() {
  const { success } = useToast();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
  };

  // LOGIN API
 
const handleLogin = async (e) => {
  e.preventDefault();

  if (loading) return;

  const email = form.email.trim().toLowerCase();
  const password = form.password;

  if (!email || !password) {
    setError("Please enter your email and password.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    setError("Please enter a valid email address.");
    return;
  }

  try {
    setLoading(true);
    setError("");

    // Authenticate through AuthContext.
    // This updates user, access token, session hint,
    // isAuthenticated, and redirects to /dashboard.
    await login(email, password, form.rememberMe);

    success("You have logged in successfully.", {
      title: "Welcome Back",
      description: "Your account has been authenticated.",
      duration: 4000,
    });

  } catch (err) {
    console.error("Login error:", err);

    setError(
      err.response?.data?.message ||
      err.message ||
      "Unable to log in. Please check your credentials."
    );

  } finally {
    setLoading(false);
  }
};


  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-white px-4">

      {/* LOGIN CONTENT */}
      <form
        onSubmit={handleLogin}
        className="relative z-10 flex w-full max-w-md flex-col items-center gap-5"
      >
        {/* HEADER */}
        <div className="text-center">
        <img src={LOGO} alt="" className="w-32 m-auto" />
          <h1 className="bg-gradient-to-r from-[#002049] via-blue-600 to-cyan-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm font-semibold text-gray-600">
            Provide your account credentials to log in to SARMS.
          </p>
        </div>

        {/* EMAIL */}
        <div className="flex w-full items-center gap-2 rounded-xl border border-gray-300 bg-white/80 p-3 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
          <Mail className="shrink-0 text-blue-600" size={20} />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            autoComplete="email"
            required
            disabled={loading}
            className="w-full border-none bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
          />
        </div>

        {/* PASSWORD */}
        <div className="flex w-full items-center gap-2 rounded-xl border border-gray-300 bg-white/80 p-3 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
          <Lock className="shrink-0 text-blue-600" size={20} />

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            autoComplete="current-password"
            required
            disabled={loading}
            className="w-full border-none bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="shrink-0 text-slate-400 transition hover:text-blue-600"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>

        {/* REMEMBER ME / FORGOT PASSWORD */}
        <div className="flex w-full items-center justify-between">

          <label className="group flex cursor-pointer select-none items-center gap-2.5">
            <input
              type="checkbox"
              name="rememberMe"
              checked={form.rememberMe}
              onChange={handleChange}
              disabled={loading}
              className="peer sr-only"
            />

            <span className="flex h-5 w-5 items-center justify-center rounded-md border border-slate-300 bg-white text-white transition-all peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-focus-visible:ring-4 peer-focus-visible:ring-blue-500/20">
              <svg
                className={`h-3.5 w-3.5 ${
                  form.rememberMe ? "opacity-100" : "opacity-0"
                }`}
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M4 10L8 14L16 6"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <span className="text-sm font-medium text-slate-600 transition-colors group-hover:text-blue-600">
              Remember me
            </span>
          </label>

          <Link
            to="/forget-password"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
          >
            Forgot Password?
          </Link>
        </div>

        {/* ERROR */}
        {error && (
          <div className="flex w-full items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3">
            <AlertCircle
              size={17}
              className="mt-0.5 shrink-0 text-red-500"
            />

            <p className="text-xs font-medium text-red-600">
              {error}
            </p>
          </div>
        )}

        {/* LOGIN BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-900 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-900 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <RefreshCw size={17} className="animate-spin" />
              Authenticating...
            </>
          ) : (
            "Login"
          )}
        </button>

      </form>

      {/* BACKGROUND DECORATIONS */}
      <div className="absolute -right-14 top-14 h-[500px] w-[200px] rounded-full border-4 border-blue-500 bg-gradient-to-br from-blue-600 to-blue-900 shadow-lg" />

      <div className="absolute -left-14 bottom-14 h-[500px] w-[200px] rounded-full border-4 border-blue-500 bg-gradient-to-br from-blue-600 to-blue-900 shadow-lg" />

      <div className="absolute -right-24 -top-44 h-[500px] w-[500px] rounded-full border-4 border-blue-500 bg-gradient-to-br from-blue-600 to-blue-900 shadow-lg" />

      <div className="absolute -bottom-44 -left-24 h-[500px] w-[500px] rounded-full border-4 border-blue-500 bg-gradient-to-br from-blue-600 to-blue-900 shadow-lg" />

      <AppVersion />
    </div>
  );
}

export default Login;
