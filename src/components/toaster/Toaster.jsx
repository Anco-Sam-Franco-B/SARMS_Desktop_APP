
import { useMemo } from "react";
import Toast from "./Toast";
import "./toaster.css";

const POSITIONS = [
  "top",
  "top-left",
  "top-center",
  "top-right",
  "bottom",
  "bottom-left",
  "bottom-center",
  "bottom-right",
];

export default function Toaster({
  toasts = [],
  removeToast,
  dismissToast,
  position = "top-right",
}) {
  const groupedToasts = useMemo(() => {
    return toasts.reduce((groups, toast) => {
      const toastPosition = POSITIONS.includes(toast.position)
        ? toast.position
        : position;

      if (!groups[toastPosition]) {
        groups[toastPosition] = [];
      }

      groups[toastPosition].push(toast);

      return groups;
    }, {});
  }, [toasts, position]);

  return (
    <>
      {POSITIONS.map((item) => {
        const positionToasts = groupedToasts[item] || [];

        if (!positionToasts.length) return null;

        return (
          <div
            key={item}
            className={`toast-container toast-${item}`}
            aria-live="polite"
            aria-atomic="false"
          >
            {positionToasts.map((toast) => (
              <Toast
                key={toast.id}
                toast={toast}
                dismiss={() => dismissToast(toast.id)}
                remove={() => removeToast(toast.id)}
              />
            ))}
          </div>
        );
      })}
    </>
  );
}
