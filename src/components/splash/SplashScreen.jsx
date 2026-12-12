
import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import Logo from "../../assets/logo.png";

export default function SplashScreen() {
  const [progress, setProgress] = useState(0);

  const [status, setStatus] = useState(
    "Initializing application..."
  );

  const latestSequence = useRef(-1);

  useEffect(() => {
    const api = window.electronAPI;

    if (!api?.onSplashProgress) {
      console.error("Electron splash progress API unavailable.");
      return;
    }

    let active = true;

    // Update progress and status from Electron.
    const updateProgress = (data) => {
      if (!active || !data) return;

      const sequence = data.sequence ?? 0;

      // Ignore outdated progress events.
      if (sequence < latestSequence.current) return;

      latestSequence.current = sequence;

      setProgress(
        Math.min(100, Math.max(0, data.progress ?? 0))
      );

      setStatus(
        data.status ?? "Initializing application..."
      );
    };

    // Subscribe to progress events first.
    const unsubscribe = api.onSplashProgress(updateProgress);

    // Retrieve the latest progress snapshot.
    if (api.getSplashProgress) {
      api.getSplashProgress()
        .then(updateProgress)
        .catch((error) => {
          console.error("Splash progress error:", error);
        });
    }

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const isComplete = progress >= 100;

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#030b1b] text-white select-none">

      {/* Background */}
      <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[100px]" />

      <div className="absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-indigo-600/20 blur-[100px]" />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center px-8">

        {/* Animated logo */}
        <div className="relative mb-2 flex h-14 w-14 items-center justify-center">

          <div className="absolute inset-0 animate-ping rounded-[28px] bg-blue-500/10" />

          <div className="absolute inset-0 rounded-[28px] border border-blue-400/30 shadow-[0_0_45px_rgba(37,99,235,0.25)]" />

          <div className="relative  flex h-12 w-12 items-center justify-center rounded-[24px]  shadow-2xl shadow-blue-500/30">

            <img
              src={Logo}
              alt="SRAMS Logo"
              className="h-9 w-9 object-contain"
              draggable="false"
            />

          </div>
        </div>

        {/* Branding */}
        <h1 className="text-center text-2xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
            SARMS
          </span>
        </h1>

        <p className="mt-2 text-center text-xs font-medium tracking-[0.18em] text-slate-400">
          STUDENT ACADEMICS & RECORDS
        </p>

        <p className="text-center text-xs tracking-[0.18em] text-slate-500">
          MANAGEMENT SYSTEM
        </p>

        {/* Loading */}
        <div className="mt-7 w-full">

          <div className="mb-3 flex items-center justify-between gap-3">

            {/* Dynamic status */}
            <span
              className="min-w-0 truncate text-xs font-medium text-slate-400"
              title={status}
            >
              {status}
            </span>

            {/* Dynamic percentage */}
            <span className="shrink-0 text-xs font-bold tabular-nums text-blue-400">
              {progress}%
            </span>

          </div>

          {/* Progress bar */}
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-800">

            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 transition-all duration-700 ease-out"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

          {/* Loading indicator */}
          <div className="mt-2 flex items-center justify-center gap-2 text-xs text-slate-500">

            {isComplete ? (
              <CheckCircle2
                size={15}
                className="text-emerald-400"
              />
            ) : (
              <LoaderCircle
                size={15}
                className="animate-spin text-blue-400"
              />
            )}

            <span>
              {isComplete
                ? "Workspace prepared successfully"
                : "Please wait while we prepare your workspace"}
            </span>

          </div>

        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center gap-2 text-[11px] text-slate-600">

          <ShieldCheck size={13} />

          <span>Secure Academic Management</span>

        </div>

        <p className="mt-2 text-[10px] text-slate-700">
          Created by SAM FRANCO B.
        </p>

      </div>
    </div>
  );
}
