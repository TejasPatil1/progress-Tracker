const { app, BrowserWindow } = require("electron");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const http = require("http");

let win;
let devServer;
let windowOpened = false; // 👈 prevent multiple windows

// 🧹 Remove lock + free port 3000
function cleanNextLockAndPort() {
  try {
    const lockPath = path.join(__dirname, ".next", "dev", "lock");
    if (fs.existsSync(lockPath)) {
      fs.unlinkSync(lockPath);
      console.log("🧹 Removed old Next.js lock file");
    }
  } catch (err) {
    console.error("⚠️ Could not remove lock file:", err.message);
  }

  exec("npx kill-port 3000", () => console.log("🔪 Freed port 3000"));
}

// 🔄 Wait until server is ready before opening window
function waitForServer(url, callback) {
  const interval = setInterval(() => {
    http
      .get(url, (res) => {
        if (res.statusCode === 200 && !windowOpened) {
          windowOpened = true;
          clearInterval(interval);
          console.log("✅ Next.js server ready!");
          callback();
        }
      })
      .on("error", () => {}); // keep retrying
  }, 1000);
}

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "AI Roadmap Tracker",
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
    fullscreen: true, // 👈 opens in full-screen mode
    // or use: show: false, then win.maximize(); win.show(); if you prefer
  });

  win.loadURL("http://localhost:3000");

  win.on("closed", () => {
    if (devServer) {
      console.log("🛑 Stopping Next.js dev server...");
      devServer.kill();
    }
    win = null;
    app.quit();
  });
}

app.commandLine.appendSwitch("disable-gpu-shader-disk-cache");

app.whenReady().then(() => {
  cleanNextLockAndPort();

  console.log("🚀 Starting Next.js dev server...");
  // start dev server silently
  devServer = exec("npm run dev", {
    cwd: __dirname,
    windowsHide: true, // 👈 hides background CMD window
  });

  devServer.stdout.on("data", (data) => console.log(data.toString()));
  devServer.stderr.on("data", (data) => console.error(data.toString()));

  // Wait until the server is live
  waitForServer("http://localhost:3000", createWindow);
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
