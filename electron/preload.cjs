
const { contextBridge, ipcRenderer } = require("electron");

// ============================================
// SAFE IPC API
// ============================================

contextBridge.exposeInMainWorld("electronAPI", {

  // ==========================================
  // APPLICATION
  // ==========================================

  getAppVersion: () => {
    return ipcRenderer.invoke("app:get-version");
  },
  openExternal: (url) => ipcRenderer.invoke("open-external", url),

  // ==========================================
  // AUTO UPDATER
  // ==========================================

  updater: {
    check: () => ipcRenderer.invoke("updater:check"),

    install: () => ipcRenderer.invoke("updater:install"),

    onStatus: (callback) => {
      const handler = (_event, data) => callback(data);

      ipcRenderer.on("updater:status", handler);

      return () => {
        ipcRenderer.removeListener("updater:status", handler);
      };
    }
  },

  // ==========================================
  // WINDOW CONTROLS
  // ==========================================

  minimize: () => {
    ipcRenderer.send("window:minimize");
  },

  toggleMaximize: () => {
    return ipcRenderer.invoke("window:toggle-maximize");
  },

  close: () => {
    ipcRenderer.send("window:close");
  },

  // ==========================================
  // SPLASH SCREEN
  // ==========================================

  // Retrieve the latest progress snapshot.

  getSplashProgress: () => {
    return ipcRenderer.invoke("splash:get-progress");
  },

  // Listen for real-time splash progress updates.

  onSplashProgress: (callback) => {
    if (typeof callback !== "function") {
      throw new TypeError(
        "onSplashProgress requires a callback function."
      );
    }

    const listener = (_event, data) => {
      try {
        callback(data);
      } catch (error) {
        console.error(
          "Splash progress callback error:",
          error
        );
      }
    };

    ipcRenderer.on("splash:progress", listener);

    // Return cleanup function.

    let subscribed = true;

    return () => {
      if (!subscribed) return;

      subscribed = false;

      ipcRenderer.removeListener(
        "splash:progress",
        listener
      );
    };
  },

});
