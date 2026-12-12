
import React, { useEffect, useState } from "react";
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AppVersion from "../../components/AppVersion";
import { passwordRecoveryAPI } from "../../services/api";
import { useToast } from "../../context/useToast";
import LOGO from '../../assets/logo.png'

function ChangePassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const { success } = useToast();

  const { email, resetToken } = location.state || {};

  const [form, setForm] = useState({
    new_password: "",
    confirm_password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Require a valid OTP verification session
  useEffect(() => {
    if (!email || !resetToken) {
      navigate("/forgot-password", { replace: true });
    }
  }, [email, resetToken, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // CHANGE PASSWORD API
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const { new_password, confirm_password } = form;

    if (!new_password || !confirm_password) {
      setError("Please fill in both password fields.");
      return;
    }

    if (new_password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (new TextEncoder().encode(new_password).length > 72) {
      setError("Password must not exceed 72 bytes.");
      return;
    }

    if (new_password !== confirm_password) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await passwordRecoveryAPI.changePassword(
        email,
        resetToken,
        new_password,
        confirm_password
      );

      success("Your password has been changed successfully.", {
        title: "Password Updated",
        description: "You can now log in using your new password.",
        duration: 5000,
      });

      setForm({
        new_password: "",
        confirm_password: "",
      });

      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Change password error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to change your password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!email || !resetToken) return null;

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-white px-4">

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-5">

        {/* HEADER */}
        <div className="text-center">
          <img src={LOGO} alt="" className="w-32 m-auto" />
          {/* <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-900 text-white shadow-lg shadow-blue-600/20">
            <Lock size={30} />
          </div> */}

          <h1 className="bg-gradient-to-r from-[#002049] via-blue-600 to-cyan-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            Change password!
          </h1>

          <p className="mt-2 text-sm font-medium text-gray-600">
            Create a new password to secure your account.
          </p>
        </div>

        {/* VERIFIED EMAIL */}
        <div className="flex w-full items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-2">
          <CheckCircle2 className="shrink-0 text-emerald-500" size={19} />

          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              Verified account
            </p>

            <p className="truncate text-[11px] font-semibold text-slate-700">
              {email}
            </p>
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-4"
        >

          {/* NEW PASSWORD */}
          <div>
            <label className="mb-2 block text-xs font-bold text-slate-700">
              New password
            </label>

            <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white p-3 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
              <Lock size={19} className="shrink-0 text-blue-600" />

              <input
                type={showPassword ? "text" : "password"}
                name="new_password"
                value={form.new_password}
                onChange={handleChange}
                placeholder="Enter new password"
                autoComplete="new-password"
                disabled={loading}
                className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-blue-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="mb-2 block text-xs font-bold text-slate-700">
              Confirm new password
            </label>

            <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white p-3 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
              <Lock size={19} className="shrink-0 text-blue-600" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirm_password"
                value={form.confirm_password}
                onChange={handleChange}
                placeholder="Confirm new password"
                autoComplete="new-password"
                disabled={loading}
                className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="text-slate-400 hover:text-blue-600"
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* PASSWORD REQUIREMENTS */}
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="mb-2 text-[9px] font-bold text-slate-600">
              Password requirements
            </p>

            <div className="space-y-1.5 text-[9px] text-slate-500">
              <p className="flex items-center gap-2">
                <CheckCircle2
                  size={13}
                  className={
                    form.new_password.length >= 8
                      ? "text-emerald-500"
                      : "text-slate-300"
                  }
                />
                At least 8 characters
              </p>

              <p className="flex items-center gap-2">
                <CheckCircle2
                  size={13}
                  className={
                    form.new_password === form.confirm_password &&
                    form.confirm_password.length > 0
                      ? "text-emerald-500"
                      : "text-slate-300"
                  }
                />
                Passwords must match
              </p>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3">
              <AlertCircle
                size={16}
                className="mt-0.5 shrink-0 text-red-500"
              />

              <p className="text-xs font-medium text-red-600">
                {error}
              </p>
            </div>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-900 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-900 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <RefreshCw size={17} className="animate-spin" />
                Updating password...
              </>
            ) : (
              <>
                <Lock size={17} />
                Change password
              </>
            )}
          </button>
        </form>

        {/* LOGIN LINK */}
        <div className="flex w-full items-center justify-center gap-2 text-xs text-blue-400">
          <span className="h-px flex-1 bg-slate-200" />
          Or
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <Link
          to="/login"
          className="text-center text-sm font-medium text-slate-600 transition-colors hover:text-blue-500"
        >
          I remember my account password,{" "}
          <span className="font-bold text-blue-600">Login</span>
        </Link>
      </div>

      {/* BACKGROUND DECORATIONS */}
      <div className="absolute -right-14 top-14 h-[500px] w-[200px] rounded-full border-4 border-blue-500 bg-gradient-to-br from-blue-600 to-blue-900 shadow-lg" />

      <div className="absolute -left-14 bottom-14 h-[500px] w-[200px] rounded-full border-4 border-blue-500 bg-gradient-to-br from-blue-600 to-blue-900 shadow-lg" />

      <div className="absolute -right-24 -top-44 h-[500px] w-[500px] rounded-full border-4 border-blue-500 bg-gradient-to-br from-blue-600 to-blue-900" />

      <div className="absolute -bottom-44 -left-24 h-[500px] w-[500px] rounded-full border-4 border-blue-500 bg-gradient-to-br from-blue-600 to-blue-900" />

      <AppVersion />
    </div>
  );
}

export default ChangePassword;
