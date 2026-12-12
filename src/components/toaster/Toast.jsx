
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  LoaderCircle,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const styles = {
  success: {
    icon: CheckCircle2,
    color: "text-emerald-500",
    progress: "bg-emerald-500",
  },
  error: {
    icon: XCircle,
    color: "text-red-500",
    progress: "bg-red-500",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-500",
    progress: "bg-amber-500",
  },
  info: {
    icon: Info,
    color: "text-blue-500",
    progress: "bg-blue-500",
  },
  loading: {
    icon: LoaderCircle,
    color: "text-violet-500",
    progress: "bg-violet-500",
  },
};

export default function Toast({
  toast,
  dismiss,
  remove,
}) {
  const [progress, setProgress] = useState(100);
  const [entered, setEntered] = useState(false);

  const style = styles[toast.type] || styles.info;
  const Icon = style.icon;

  useEffect(() => {
    const enterFrame = requestAnimationFrame(() => {
      setEntered(true);
    });

    return () => cancelAnimationFrame(enterFrame);
  }, []);

  useEffect(() => {
    if (!toast.visible) {
      const exitFrame = requestAnimationFrame(() => {
        setEntered(false);
      });

      const timer = setTimeout(() => {
        remove(toast.id);
      }, 250);

      return () => {
        cancelAnimationFrame(exitFrame);
        clearTimeout(timer);
      };
    }

    if (toast.duration <= 0) return;

    const start = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(
        0,
        100 - (elapsed / toast.duration) * 100
      );

      setProgress(remaining);

      if (remaining <= 0) {
        clearInterval(interval);
        dismiss(toast.id);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [
    toast.id,
    toast.visible,
    toast.duration,
    dismiss,
    remove,
  ]);

  return (
    <div
      role={toast.type === "error" ? "alert" : "status"}
      aria-live={toast.type === "error" ? "assertive" : "polite"}
      className={`toast-card ${
        entered && toast.visible
          ? "toast-entered"
          : "toast-exited"
      }`}
    >
      <div className="flex items-start gap-3 p-4">
        <div className={`mt-0.5 shrink-0 ${style.color}`}>
          <Icon
            size={21}
            className={
              toast.type === "loading" ? "animate-spin" : ""
            }
          />
        </div>

        <div className="min-w-0 flex-1">
          {toast.title && (
            <h4 className="text-sm font-semibold text-slate-100">
              {toast.title}
            </h4>
          )}

          <p className="text-sm font-medium text-slate-100">
            {toast.message}
          </p>

          {toast.description && (
            <p className="mt-1 text-xs leading-5 text-slate-400">
              {toast.description}
            </p>
          )}
        </div>

        <button
          onClick={() => dismiss(toast.id)}
          aria-label="Close notification"
          className="shrink-0 rounded-md p-1 text-slate-500 transition hover:bg-white/10 hover:text-white"
        >
          <X size={16} />
        </button>
      </div>

      {toast.duration > 0 && (
        <div className="h-0.5 w-full bg-white/5">
          <div
            className={`h-full ${style.progress}`}
            style={{
              width: `${progress}%`,
              transition: "width 40ms linear",
            }}
          />
        </div>
      )}
    </div>
  );
}
