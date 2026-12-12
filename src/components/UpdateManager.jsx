
import { useEffect, useState } from "react";
import {
  Download,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  X
} from "lucide-react";

export default function UpdateManager() {
  const [update, setUpdate] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.electronAPI?.updater) return;

    const unsubscribe = window.electronAPI.updater.onStatus((data) => {
      setUpdate(data);

      if (
        ["available", "downloading", "downloaded", "error"].includes(
          data.status
        )
      ) {
        setVisible(true);
      }
    });

    return unsubscribe;
  }, []);

  if (!visible || !update) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[9999] w-[360px] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            {update.status === "downloaded" ? (
              <CheckCircle size={22} />
            ) : update.status === "error" ? (
              <AlertCircle size={22} />
            ) : (
              <Download size={22} />
            )}
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              Application Update
            </h3>
            <p className="text-xs text-slate-500">
              SRAMS Desktop
            </p>
          </div>
        </div>

        <button
          onClick={() => setVisible(false)}
          className="text-slate-400 hover:text-slate-700"
        >
          <X size={18} />
        </button>
      </div>

      <p className="mt-4 text-sm text-slate-600">
        {update.message}
      </p>

      {update.status === "downloading" && (
        <div className="mt-4">
          <div className="mb-2 flex justify-between text-xs">
            <span>Downloading update</span>
            <span>{update.percent}%</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${update.percent}%` }}
            />
          </div>
        </div>
      )}

      {update.status === "downloaded" && (
        <button
          onClick={() => window.electronAPI.updater.install()}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <RefreshCw size={16} />
          Restart and Install
        </button>
      )}

      {update.status === "error" && (
        <button
          onClick={() => window.electronAPI.updater.check()}
          className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
