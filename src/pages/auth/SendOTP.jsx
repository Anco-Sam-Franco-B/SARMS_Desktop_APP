
import React, { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  X,
  Mail,
  Clock3,
  ArrowRight,
  Send,
  ChevronLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import useModel from "../../store/modelStore";
import { useToast } from "../../context/useToast";
import { passwordRecoveryAPI } from "../../services/api";

function SendOTP({ email }) {
  const { setFoundModel } = useModel();
  const { success } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState("email");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const [seconds, setSeconds] = useState(300);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");

  const inputRefs = useRef([]);

  const normalizedEmail = String(email || "").trim().toLowerCase();

  const isComplete = otp.every((digit) => digit !== "");
  const isExpired = seconds === 0;

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const timer = `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;

  // COUNTDOWN
  useEffect(() => {
    if (step !== "otp" || seconds <= 0) return;

    const interval = setInterval(() => {
      setSeconds((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [step, seconds]);

  // SEND OTP
  const sendOTP = async () => {
    if (!normalizedEmail) {
      setError("Email address is missing.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await passwordRecoveryAPI.sendOTP(normalizedEmail);

      setOtp(["", "", "", "", "", ""]);
      setSeconds(300);
      setStep("otp");

      success("Verification code sent to your email.", {
        title: "OTP Sent",
        description: "Check your inbox for the six-digit verification code.",
        duration: 5000,
      });

      setTimeout(() => inputRefs.current[0]?.focus(), 100);
    } catch (err) {
      console.error("Send OTP error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to send the verification code. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // OTP INPUT
  const handleOTPChange = (value, index) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updatedOTP = [...otp];
    updatedOTP[index] = digit;

    setOtp(updatedOTP);
    setError("");

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // KEYBOARD NAVIGATION
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // PASTE OTP
  const handlePaste = (e) => {
    e.preventDefault();

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedValue) return;

    const updatedOTP = Array(6).fill("");

    pastedValue.split("").forEach((digit, index) => {
      updatedOTP[index] = digit;
    });

    setOtp(updatedOTP);
    setError("");

    inputRefs.current[Math.min(pastedValue.length, 5)]?.focus();
  };

  // RESEND OTP
  const resendOTP = async () => {
    if (resending || seconds > 0) return;

    try {
      setResending(true);
      setError("");

      await passwordRecoveryAPI.sendOTP(normalizedEmail);

      setOtp(["", "", "", "", "", ""]);
      setSeconds(300);

      success("A new verification code has been sent.", {
        title: "OTP Resent",
        description: "Check your email for the new verification code.",
        duration: 5000,
      });

      inputRefs.current[0]?.focus();
    } catch (err) {
      console.error("Resend OTP error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to resend the verification code."
      );
    } finally {
      setResending(false);
    }
  };

  // VERIFY OTP
  const verifyOTP = async () => {
    if (!isComplete || isExpired || loading) return;

    try {
      setLoading(true);
      setError("");

      const response = await passwordRecoveryAPI.verifyOTP(
        normalizedEmail,
        otp.join("")
      );

      const resetToken = response.data?.data?.resetToken;

      if (!resetToken) {
        throw new Error("Reset token was not returned by the server.");
      }

      success("Your email has been verified.", {
        title: "Verification Successful",
        description: "You can now change your password.",
        duration: 4000,
      });

      setFoundModel(false);

      navigate("/change-password", {
        state: {
          email: normalizedEmail,
          resetToken,
        },
      });
    } catch (err) {
      console.error("OTP verification error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Invalid or expired verification code."
      );

      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  // CLOSE MODAL
  const closeModal = () => {
    if (loading || resending) return;
    setFoundModel(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
      <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

        {/* TOP PROGRESS */}
        <div className="absolute left-0 top-0 h-1 w-full bg-slate-100">
          <div
            className={`h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500 ${
              step === "otp" ? "w-full" : "w-1/2"
            }`}
          />
        </div>

        <div className="px-5 pb-5 pt-6">

          {/* CLOSE */}
          <button
            type="button"
            onClick={closeModal}
            disabled={loading || resending}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
          >
            <X size={16} />
          </button>

          {/* ICON */}
          <div className="mb-3 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-600/20">
              {step === "email" ? (
                <Mail size={27} />
              ) : (
                <ShieldCheck size={29} />
              )}
            </div>
          </div>

          {/* HEADING */}
          <div className="mb-5 text-center">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
              Step {step === "email" ? "01" : "02"} of 02
            </p>

            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
              {step === "email"
                ? "Verify your email"
                : "Enter verification code"}
            </h1>

            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              {step === "email"
                ? "Your account was found. Send a verification code to your registered email address."
                : "Enter the six-digit verification code sent to your email."}
            </p>
          </div>

          {/* EMAIL */}
          <div className="mb-4 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
            <Mail size={18} className="shrink-0 text-blue-600" />

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Registered email
              </p>

              <p className="truncate text-xs font-bold text-slate-700">
                {normalizedEmail}
              </p>
            </div>

            <CheckCircle2
              size={17}
              className="shrink-0 text-emerald-500"
            />
          </div>

          {/* STEP 1: SEND OTP */}
          {step === "email" && (
            <div className="space-y-4">

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                <div className="flex items-start gap-2">
                  <ShieldCheck
                    size={17}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />

                  <p className="text-xs leading-relaxed text-slate-600">
                    We will send a secure six-digit verification code to this
                    email address. The code will expire after five minutes.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={sendOTP}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-3 text-xs font-bold text-white shadow-md transition hover:from-blue-700 hover:to-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <RefreshCw size={15} className="animate-spin" />
                ) : (
                  <Send size={15} />
                )}

                {loading ? "Sending verification code..." : "Send OTP Code"}
                {!loading && <ArrowRight size={15} />}
              </button>

            </div>
          )}

          {/* STEP 2: OTP INPUT */}
          {step === "otp" && (
            <>
              <div className="mb-4">
                <label className="mb-2 block text-xs font-bold text-slate-700">
                  Verification code
                </label>

                <div className="flex justify-between gap-2">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(element) => {
                        inputRefs.current[index] = element;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete={index === 0 ? "one-time-code" : "off"}
                      maxLength={1}
                      value={digit}
                      disabled={loading || isExpired}
                      onChange={(e) =>
                        handleOTPChange(e.target.value, index)
                      }
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      onPaste={handlePaste}
                      className="h-11 min-w-0 flex-1 rounded-lg border-2 border-slate-200 bg-slate-50 text-center text-lg font-bold text-blue-700 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50"
                    />
                  ))}
                </div>
              </div>

              {/* TIMER */}
              <div className="mb-4 rounded-xl bg-slate-50 p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock3 size={17} className="text-blue-600" />

                    <span className="text-xs font-semibold text-slate-600">
                      {isExpired ? "Code expired" : "Expires in"}
                    </span>
                  </div>

                  <span className="font-mono text-lg font-extrabold text-blue-700">
                    {timer}
                  </span>
                </div>

                <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${(seconds / 300) * 100}%` }}
                  />
                </div>
              </div>

              {/* VERIFY */}
              <button
                type="button"
                disabled={!isComplete || isExpired || loading}
                onClick={verifyOTP}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-3 text-xs font-bold text-white shadow-md transition hover:from-blue-700 hover:to-indigo-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? (
                  <RefreshCw size={15} className="animate-spin" />
                ) : (
                  <CheckCircle2 size={15} />
                )}

                {loading ? "Verifying..." : "Verify email"}
              </button>

              {/* RESEND */}
              <div className="mt-4 text-center">
                <span className="text-xs text-slate-500">
                  Didn't receive the code?
                </span>

                <button
                  type="button"
                  disabled={seconds > 0 || resending || loading}
                  onClick={resendOTP}
                  className="ml-1 text-xs font-bold text-blue-600 hover:text-blue-800 disabled:text-slate-400"
                >
                  {resending ? "Sending..." : "Resend"}
                </button>
              </div>

              {/* BACK */}
              <button
                type="button"
                disabled={loading || resending}
                onClick={() => {
                  setStep("email");
                  setOtp(["", "", "", "", "", ""]);
                  setError("");
                }}
                className="mt-3 flex w-full items-center justify-center gap-1 text-xs font-semibold text-slate-500 transition hover:text-blue-600"
              >
                <ChevronLeft size={14} />
                Back to email confirmation
              </button>
            </>
          )}

          {/* ERROR */}
          {error && (
            <div className="mt-4 rounded-lg border border-red-100 bg-red-50 px-3 py-2">
              <p className="text-center text-xs font-medium text-red-600">
                {error}
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default SendOTP;
