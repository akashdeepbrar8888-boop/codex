const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
const fs = require('fs');

let serverProcess;

function startServer() {
  const serverPath = path.join(__dirname, '../server/index.js');
  serverProcess = spawn(process.execPath, [serverPath], {
    cwd: path.join(__dirname, '..'),
    env: process.env,
    stdio: 'inherit'
  });

  serverProcess.on('exit', (code) => {
    if (code !== 0) {
      console.error(`Jarvis API exited with code ${code}`);
    }
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1420,
    height: 920,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: '#060d1a',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  const isDev = process.argv.includes('--dev');
  const productionFile = path.join(__dirname, '../client/dist/index.html');

  if (isDev) {
    win.loadURL('http://localhost:5173');
  } else {
    win.loadFile(productionFile);
  }

  win.once('ready-to-show', () => {
    win.show();
  });

  if (isDev) {
    win.webContents.openDevTools({ mode: 'detach' });
  }
}

app.whenReady().then(() => {
  startServer();
  createWindow();

  // Receive renderer logs and append to a log file in userData
  ipcMain.on('renderer-log', (event, { level, message }) => {
    try {
      const logDir = app.getPath('userData');
      const logFile = path.join(logDir, 'renderer.log');
      const entry = `[${new Date().toISOString()}] ${level.toUpperCase()}: ${message}\n`;
      fs.appendFileSync(logFile, entry, 'utf8');
    } catch (e) {
      console.error('Failed to write renderer log', e);
    }
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (serverProcess) {
    serverProcess.kill();
  }
});
