
const {
  app,
  BrowserWindow,
  ipcMain,
  shell,
} = require("electron");

const { autoUpdater } = require("electron-updater");
const path = require("path");

// =====================================================
// APPLICATION CONFIGURATION
// =====================================================

const isDev = !app.isPackaged;

const VITE_DEV_SERVER_URL = "http://127.0.0.1:5173";

const PRELOAD_PATH = path.join(__dirname, "preload.cjs");
const APP_ICON = path.join(__dirname, "../build/logo.ico");
const DIST_PATH = path.join(__dirname, "../dist/index.html");

const MINIMUM_SPLASH_DISPLAY_TIME = 10_000;

// =====================================================
// WINDOW REFERENCES
// =====================================================

let mainWindow = null;
let splashWindow = null;

let splashStartedAt = 0;
let splashTimer = null;
let updaterInterval = null;
let updateCheckStarted = false;

// =====================================================
// SPLASH PROGRESS
// =====================================================

let progressVersion = 0;

let latestSplashProgress = {
  progress: 0,
  status: "Initializing SARMS...",
  sequence: progressVersion,
};

function sendSplashProgress(progress, status) {
  latestSplashProgress = {
    progress: Math.min(100, Math.max(0, progress)),
    status,
    sequence: ++progressVersion,
  };

  if (
    splashWindow &&
    !splashWindow.isDestroyed() &&
    !splashWindow.webContents.isDestroyed()
  ) {
    splashWindow.webContents.send(
      "splash:progress",
      latestSplashProgress
    );
  }
}

// =====================================================
// LOADING ERROR HANDLING
// =====================================================

function handleLoadingFailure(
  windowName,
  event,
  errorCode,
  errorDescription,
  validatedURL,
  isMainFrame
) {
  // Chromium ERR_ABORTED (-3) is commonly caused by
  // cancelled or replaced navigation. It is not always fatal.
  if (errorCode === -3) {
    return;
  }

  if (!isMainFrame) {
    return;
  }

  console.error(`${windowName} loading failed:`, {
    errorCode,
    errorDescription,
    validatedURL,
  });

  if (windowName === "Main application") {
    sendSplashProgress(
      75,
      "Application loading encountered an error."
    );
  }
}

// =====================================================
// SECURE EXTERNAL NAVIGATION
// =====================================================

async function openExternalUrl(url) {
  const parsedUrl = new URL(url);

  if (
    parsedUrl.protocol !== "https:" &&
    parsedUrl.protocol !== "http:"
  ) {
    throw new Error("Only HTTP and HTTPS URLs are allowed.");
  }

  await shell.openExternal(parsedUrl.href);
}

// Handle requests from React to open external websites.
ipcMain.handle("open-external", async (event, url) => {
  try {
    if (typeof url !== "string" || url.length > 2048) {
      throw new Error("Invalid external URL.");
    }

    await openExternalUrl(url);

    return { success: true };
  } catch (error) {
    console.error("External URL error:", error);
    throw error;
  }
});

// Prevent external websites from replacing the Electron app.
function configureExternalNavigation(window) {
  window.webContents.setWindowOpenHandler(({ url }) => {
    openExternalUrl(url).catch(console.error);

    return { action: "deny" };
  });

  window.webContents.on("will-navigate", (event, url) => {
    try {
      const target = new URL(url);

      const isInternal = isDev
        ? target.origin === new URL(VITE_DEV_SERVER_URL).origin
        : target.protocol === "file:";

      if (!isInternal) {
        event.preventDefault();

        if (
          target.protocol === "http:" ||
          target.protocol === "https:"
        ) {
          openExternalUrl(url).catch(console.error);
        }
      }
    } catch (error) {
      event.preventDefault();
      console.error("Navigation rejected:", error);
    }
  });
}

// =====================================================
// AUTO UPDATER
// =====================================================

function sendUpdateStatus(status) {
  BrowserWindow.getAllWindows().forEach((window) => {
    if (
      !window.isDestroyed() &&
      !window.webContents.isDestroyed()
    ) {
      window.webContents.send("updater:status", status);
    }
  });
}

function setupAutoUpdater() {
  if (!app.isPackaged || updateCheckStarted) {
    return;
  }

  updateCheckStarted = true;

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = false;

  autoUpdater.on("checking-for-update", () => {
    sendUpdateStatus({
      status: "checking",
      message: "Checking for updates...",
    });
  });

  autoUpdater.on("update-available", (info) => {
    sendUpdateStatus({
      status: "available",
      version: info.version,
      message: `Version ${info.version} is available. Downloading...`,
    });
  });

  autoUpdater.on("update-not-available", (info) => {
    sendUpdateStatus({
      status: "up-to-date",
      version: info.version,
      message: "You are using the latest version.",
    });
  });

  autoUpdater.on("download-progress", (progress) => {
    sendUpdateStatus({
      status: "downloading",
      percent: Math.round(progress.percent),
      transferred: progress.transferred,
      total: progress.total,
      message: `Downloading update: ${Math.round(progress.percent)}%`,
    });
  });

  autoUpdater.on("update-downloaded", (info) => {
    sendUpdateStatus({
      status: "downloaded",
      version: info.version,
      message: `Version ${info.version} is ready to install.`,
    });
  });

  autoUpdater.on("error", (error) => {
    console.error("Auto updater error:", error);

    sendUpdateStatus({
      status: "error",
      message: error.message || "An update error occurred.",
    });
  });

  // Initial update check.
  autoUpdater.checkForUpdates().catch((error) => {
    console.error("Initial update check failed:", error);
  });

  // Check for updates every 6 hours.
  updaterInterval = setInterval(() => {
    autoUpdater.checkForUpdates().catch((error) => {
      console.error("Scheduled update check failed:", error);
    });
  }, 6 * 60 * 60 * 1000);

  updaterInterval.unref();
}

// Renderer requests an update check.
ipcMain.handle("updater:check", async () => {
  if (!app.isPackaged) {
    return { status: "development" };
  }

  try {
    await autoUpdater.checkForUpdates();

    return { status: "checking" };
  } catch (error) {
    return {
      status: "error",
      message: error.message,
    };
  }
});

// Install update after user approval.
ipcMain.handle("updater:install", () => {
  if (!app.isPackaged) {
    return { status: "development" };
  }

  autoUpdater.quitAndInstall(false, true);

  return { status: "installing" };
});

// =====================================================
// SPLASH WINDOW
// =====================================================

function createSplashWindow() {
  splashWindow = new BrowserWindow({
    width: 500,
    height: 420,

    frame: false,
    transparent: false,
    resizable: false,
    movable: true,
    center: true,
    alwaysOnTop: true,
    show: false,

    icon: APP_ICON,
    backgroundColor: "#030b1b",

    webPreferences: {
      preload: PRELOAD_PATH,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  configureExternalNavigation(splashWindow);

  splashWindow.once("ready-to-show", () => {
    if (!splashWindow || splashWindow.isDestroyed()) {
      return;
    }

    splashWindow.show();

    sendSplashProgress(10, "Initializing SARMS...");
  });

  splashWindow.webContents.on(
    "did-fail-load",
    (event, errorCode, errorDescription, validatedURL, isMainFrame) => {
      handleLoadingFailure(
        "Splash screen",
        event,
        errorCode,
        errorDescription,
        validatedURL,
        isMainFrame
      );
    }
  );

  splashWindow.on("closed", () => {
    splashWindow = null;
  });

  const loadPromise = isDev
    ? splashWindow.loadURL(`${VITE_DEV_SERVER_URL}/#/splash`)
    : splashWindow.loadFile(DIST_PATH, {
        hash: "/splash",
      });

  loadPromise.catch((error) => {
    console.error("Unable to load splash screen:", error);
  });
}

// =====================================================
// MAIN APPLICATION WINDOW
// =====================================================

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 1100,

    minWidth: 900,
    minHeight: 700,

    frame: false,
    transparent: true,
    backgroundColor: "#00000000",
    hasShadow: true,

    show: false,
    icon: APP_ICON,

    webPreferences: {
      preload: PRELOAD_PATH,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  configureExternalNavigation(mainWindow);

  sendSplashProgress(25, "Main window created.");

  // Successful page loading.
  mainWindow.webContents.once("did-finish-load", () => {
    sendSplashProgress(
      75,
      "Loading application modules..."
    );

    console.log("SARMS renderer loaded successfully.");
  });

  // Failed page loading.
  mainWindow.webContents.on(
    "did-fail-load",
    (event, errorCode, errorDescription, validatedURL, isMainFrame) => {
      handleLoadingFailure(
        "Main application",
        event,
        errorCode,
        errorDescription,
        validatedURL,
        isMainFrame
      );
    }
  );

  sendSplashProgress(50, "Loading application content...");

  // Load React application.
  const loadPromise = isDev
    ? mainWindow.loadURL(VITE_DEV_SERVER_URL)
    : mainWindow.loadFile(DIST_PATH);

  loadPromise.catch((error) => {
    console.error("Unable to load SARMS application:", error);

    sendSplashProgress(
      75,
      "Unable to load application. Please check the installation."
    );
  });

  // Show application after it becomes ready.
  mainWindow.once("ready-to-show", () => {
    if (!mainWindow || mainWindow.isDestroyed()) {
      return;
    }

    sendSplashProgress(100, "SARMS is ready!");

    const elapsed = Date.now() - splashStartedAt;

    const remainingTime = Math.max(
      0,
      MINIMUM_SPLASH_DISPLAY_TIME - elapsed
    );

    console.log(
      `SARMS ready. Splash remaining: ${remainingTime}ms`
    );

    splashTimer = setTimeout(() => {
      if (!mainWindow || mainWindow.isDestroyed()) {
        return;
      }

      mainWindow.show();

      if (splashWindow && !splashWindow.isDestroyed()) {
        splashWindow.close();
      }

      splashWindow = null;
      splashTimer = null;
    }, remainingTime);
  });

  mainWindow.on("closed", () => {
    mainWindow = null;

    if (splashTimer) {
      clearTimeout(splashTimer);
      splashTimer = null;
    }

    if (splashWindow && !splashWindow.isDestroyed()) {
      splashWindow.close();
      splashWindow = null;
    }
  });
}

// =====================================================
// CREATE APPLICATION WINDOWS
// =====================================================

function createAppWindows() {
  splashStartedAt = Date.now();

  sendSplashProgress(0, "Starting SARMS...");

  createSplashWindow();
  createMainWindow();
}

// =====================================================
// APPLICATION IPC
// =====================================================

// Application version.
ipcMain.handle("app:get-version", () => {
  return app.getVersion();
});

// Latest splash progress snapshot.
ipcMain.handle("splash:get-progress", () => {
  return latestSplashProgress;
});

// Minimize window.
ipcMain.on("window:minimize", (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);

  if (win && !win.isDestroyed()) {
    win.minimize();
  }
});

// Toggle maximize / restore.
ipcMain.handle("window:toggle-maximize", (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);

  if (!win || win.isDestroyed()) {
    return false;
  }

  if (win.isMaximized()) {
    win.unmaximize();
  } else {
    win.maximize();
  }

  return win.isMaximized();
});

// Close window.
ipcMain.on("window:close", (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);

  if (win && !win.isDestroyed()) {
    win.close();
  }
});

// =====================================================
// APPLICATION LIFECYCLE
// =====================================================

app.whenReady().then(() => {
  console.log("Starting SARMS...");
  console.log("Application mode:", isDev ? "Development" : "Production");

  createAppWindows();

  // IMPORTANT: Initialize updater on application startup.
  setupAutoUpdater();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createAppWindows();
    }
  });
});

// Close application when all windows are closed.
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

// Cleanup.
app.on("before-quit", () => {
  if (splashTimer) {
    clearTimeout(splashTimer);
    splashTimer = null;
  }

  if (updaterInterval) {
    clearInterval(updaterInterval);
    updaterInterval = null;
  }
});
