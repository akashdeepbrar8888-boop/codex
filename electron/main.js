const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const { startServer } = require('../server');

let serverInstance;
let currentServerPort = 5000;

function createWindow(serverPort) {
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

  if (isDev) {
    win.loadURL('http://localhost:5173');
  } else {
    win.loadURL(`http://127.0.0.1:${serverPort}`);
  }

  win.once('ready-to-show', () => {
    win.show();
  });

  if (isDev) {
    win.webContents.openDevTools({ mode: 'detach' });
  }
}

app.whenReady().then(async () => {
  const isDev = process.argv.includes('--dev');
  let serverPort = 5000;

  if (!isDev) {
    process.env.JARVIS_SERVE_CLIENT = '1';
    const started = await startServer(serverPort);
    serverInstance = started.server;
    serverPort = started.port;
  }

  currentServerPort = serverPort;
  createWindow(serverPort);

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
      createWindow(currentServerPort);
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (serverInstance) {
    serverInstance.close();
  }
});
