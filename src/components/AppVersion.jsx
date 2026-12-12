
import { useEffect, useState } from "react";
import {
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function AppVersion({ className = "" }) {
  const [version, setVersion] = useState("");
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    let mounted = true;

    window.electronAPI?.getAppVersion()
      .then((appVersion) => {
        if (mounted) setVersion(appVersion);
      })
      .catch(console.error);

    return () => {
      mounted = false;
    };
  }, []);

  const openGitHub = async () => {
    if (isOpening) return;

    try {
      setIsOpening(true);

      await window.electronAPI?.openExternal(
        "https://github.com/Anco-Sam-Franco-B"
      );
    } catch (error) {
      console.error("Unable to open GitHub:", error);
    } finally {
      setIsOpening(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`absolute bottom-0 left-0 w-full  px-5 pb-4 pt-3 ${className}`}
    >


      <div className="flex flex-col items-center gap-2">

        {/* Application status */}
        <div className="flex items-center justify-center gap-2">

          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>

          <span className="text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
            SARMS DESKTOP
          </span>

          <span className="h-3 w-px bg-slate-300 dark:bg-slate-700" />

          <span className="rounded-md border border-blue-200 bg-blue-100 px-2 py-0.5 text-[10px] font-bold tracking-wide text-blue-600 dark:text-blue-400">
            {version ? `v${version}` : "Loading..."}
          </span>

        </div>

        {/* Developer attribution */}
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">

          <span>Developed with</span>

          <Sparkles
            size={12}
            className="text-amber-500"
          />

          <span className="font-medium">by</span>

          <button
            type="button"
            onClick={openGitHub}
            disabled={isOpening}
            className="group inline-flex items-center gap-1 font-semibold text-blue-600 transition-all duration-200 hover:text-blue-700 hover:underline underline-offset-4 disabled:opacity-50 dark:text-blue-400 dark:hover:text-blue-300"
            title="Visit SARMS & NBSSF Team on GitHub"
          >

            SARMS & NBSSF Team

            <ExternalLink
              size={10}
              className="opacity-50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            />
          </button>

        </div>

        {/* Copyright and security */}
        <div className="flex items-center gap-2 text-[10px] text-slate-400 dark:text-slate-500">

          <ShieldCheck size={11} className="text-emerald-500" />

          <span>Secure Academic Management</span>

          <span className="h-3 w-px bg-slate-300 dark:bg-slate-700" />

          <span>
            © {currentYear - 1}–{currentYear} SARMS
          </span>

        </div>

      </div>
    </footer>
  );
}
