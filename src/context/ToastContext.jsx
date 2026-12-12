
import {
  useCallback,
  useMemo,
  useState,
} from "react";

import { ToastContext } from "./toast-context";

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((current) =>
      current.map((toast) =>
        toast.id === id
          ? { ...toast, visible: false }
          : toast
      )
    );
  }, []);

  const remove = useCallback((id) => {
    setToasts((current) =>
      current.filter((toast) => toast.id !== id)
    );
  }, []);

  const show = useCallback((message, options = {}) => {
    const id = crypto.randomUUID();

    const toast = {
      id,
      message,
      title: options.title || "",
      description: options.description || "",
      type: options.type || "info",
      duration: options.duration ?? 4000,
      position: options.position || null,
      visible: true,
      createdAt: Date.now(),
    };

    setToasts((current) => [...current, toast]);

    return id;
  }, []);

  const success = useCallback(
    (message, options = {}) =>
      show(message, { ...options, type: "success" }),
    [show]
  );

  const error = useCallback(
    (message, options = {}) =>
      show(message, { ...options, type: "error" }),
    [show]
  );

  const warning = useCallback(
    (message, options = {}) =>
      show(message, { ...options, type: "warning" }),
    [show]
  );

  const info = useCallback(
    (message, options = {}) =>
      show(message, { ...options, type: "info" }),
    [show]
  );

  const loading = useCallback(
    (message, options = {}) =>
      show(message, {
        ...options,
        type: "loading",
        duration: 0,
      }),
    [show]
  );

  const promise = useCallback(
    async (promiseValue, messages = {}) => {
      const id = loading(messages.loading || "Processing...");

      try {
        const result = await promiseValue;

        setToasts((current) =>
          current.map((toast) =>
            toast.id === id
              ? {
                  ...toast,
                  message: messages.success || "Completed successfully",
                  type: "success",
                  duration: 4000,
                  visible: true,
                }
              : toast
          )
        );

        return result;
      } catch (err) {
        setToasts((current) =>
          current.map((toast) =>
            toast.id === id
              ? {
                  ...toast,
                  message:
                    messages.error || err.message || "Something went wrong",
                  type: "error",
                  duration: 5000,
                  visible: true,
                }
              : toast
          )
        );

        throw err;
      }
    },
    [loading]
  );

  const value = useMemo(
    () => ({
      toasts,
      show,
      success,
      error,
      warning,
      info,
      loading,
      promise,
      dismiss,
      remove,
    }),
    [
      toasts,
      show,
      success,
      error,
      warning,
      info,
      loading,
      promise,
      dismiss,
      remove,
    ]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  );
}

