
import { useState } from "react";
import {
  Minus,
  Square,
  X,
  Maximize2,
} from "lucide-react";

import Logo from "../assets/logo.png";

export default function TitleBar() {
  const [maximized, setMaximized] = useState(false);

  const handleMinimize = () => {
    window.electronAPI?.minimize();
  };

  const handleMaximize = async () => {
    try {
      const result = await window.electronAPI?.toggleMaximize();

      if (typeof result === "boolean") {
        setMaximized(result);
      }
    } catch (error) {
      console.error("Failed to toggle window:", error);
    }
  };

  const handleClose = () => {
    window.electronAPI?.close();
  };

  return (
    <header
      className="fixed top-0 z-50 flex h-10 w-full select-none items-center justify-between bg-gradient-to-r from-[#010141] via-blue-700 to-blue-900 px-2 text-white "
      style={{ WebkitAppRegion: "drag" }}
    >
      {/* Application Branding */}
      <div className="flex items-center gap-3 px-4">
        <div className="flex h-7 w-7 items-center justify-center">
          <img
            src={Logo}
            alt="SRAMS Logo"
            className="h-full w-full object-contain"
            draggable="false"
          />
        </div>

        <span className="bg-gradient-to-r from-[#026fff] via-blue-600 to-cyan-400 bg-clip-text text-sm font-bold tracking-tight text-transparent">
          SARMS
        </span>
      </div>

      {/* Window Controls */}
      <div
        className="flex h-full items-center gap-1"
        style={{ WebkitAppRegion: "no-drag" }}
      >

        <button
          type="button"
          onClick={handleMinimize}
          className="flex h-10 w-10 items-center justify-center hover:bg-white/10"
          title="Minimize"
        >
          <Minus size={16} />
        </button>

        <button
          type="button"
          onClick={handleMaximize}
          className="flex h-10 w-10 items-center justify-center hover:bg-white/10"
          title="Maximize / Restore"
        >
          {maximized ? (
            <Square size={14} />
          ) : (
            <Maximize2 size={14} />
          )}
        </button>

        <button
          type="button"
          onClick={handleClose}
          className="flex h-10 w-10 items-center justify-center text-red-500 hover:bg-red-600 hover:text-white"
          title="Close"
        >
          <X size={17} />
        </button>
      </div>
    </header>
  );
}
