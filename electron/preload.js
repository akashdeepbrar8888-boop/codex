const { contextBridge, ipcRenderer } = require('electron');

// Expose basic electron info
contextBridge.exposeInMainWorld('jarvisElectron', {
  platform: process.platform,
  version: process.versions.electron,
  sendLog: (level, message) => ipcRenderer.send('renderer-log', { level, message })
});

// Capture uncaught errors and forward to main process
window.addEventListener('error', (evt) => {
  try {
    ipcRenderer.send('renderer-log', { level: 'error', message: evt.message + '\n' + (evt.error && evt.error.stack ? evt.error.stack : '') });
  } catch (e) {}
});

// Capture unhandled promise rejections
window.addEventListener('unhandledrejection', (evt) => {
  try {
    const reason = evt.reason && evt.reason.stack ? evt.reason.stack : String(evt.reason);
    ipcRenderer.send('renderer-log', { level: 'error', message: 'UnhandledRejection: ' + reason });
  } catch (e) {}
});

// Override console.error to forward messages
const _err = console.error;
console.error = function(...args) {
  try { ipcRenderer.send('renderer-log', { level: 'error', message: args.map(a => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ') }); } catch (e) {}
  _err.apply(console, args);
};
