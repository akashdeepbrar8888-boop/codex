# Codex Handoff

## Project

Jarvis Agent Workplace

Path: `C:\Users\akash\workplace\jarvis-agent-workplace`

## Current Goal

Transfer the useful chat history, build context, fixes, commands, and remaining issues into this repository so future Codex sessions can continue without losing context.

## What This App Is

- React 18 + Vite frontend.
- Tailwind CSS styling.
- Framer Motion and React Router on the client.
- Node + Express mock API in `server/index.js` and `server/data.js`.
- Electron desktop wrapper in `electron/main.js` and `electron/preload.js`.
- Packaging handled with `electron-builder`.

## Important Context From Prior Chat

- Node/npm were not initially available on PATH. That was fixed outside the repo by installing Node and making npm available.
- Electron binary extraction was missing. It was fixed by extracting the cached Electron zip into `node_modules/electron/dist` and writing `path.txt`.
- `electron-builder` failed extracting `winCodeSign` because Windows symlink privilege was missing:
  - Error: `A required privilege is not held by the client.`
  - Workarounds discussed:
    - Run packaging from an Administrator PowerShell.
    - Enable Windows Developer Mode.
    - Avoid helper extraction by using portable-only build targets.
- The packaged Electron app showed a blank window because Vite emitted absolute asset paths for a `file://` load.
  - Fix: `client/vite.config.js` now uses `base: './'`.
- Renderer logging was added so packaged-app blank screens can be diagnosed from a file.
- Server port fallback logic was added so the backend can auto-increment if the default port is already in use.

## Key Files

- `package.json`
  - Root scripts for install, dev, build, and desktop packaging.
  - Electron builder settings.
- `client/vite.config.js`
  - Important: `base: './'` is required for packaged Electron asset loading.
- `electron/main.js`
  - Starts the backend.
  - Creates the Electron window.
  - Receives renderer logs and writes them to `renderer.log`.
- `electron/preload.js`
  - Exposes safe Electron metadata.
  - Forwards renderer errors and rejected promises to the main process.
- `server/index.js`
  - Express backend entry point.
  - Includes fallback port startup behavior.
- `docs/chat-transcript.txt`
  - Human-readable summary of the previous chat and troubleshooting.

## Useful Commands

Run from the project root:

```powershell
cd C:\Users\akash\workplace\jarvis-agent-workplace
npm install
npm run install-all
```

Development:

```powershell
npm run desktop:dev
```

Build the client:

```powershell
npm run build:client
```

Package the desktop app:

```powershell
npm run desktop:build
```

Run packaged portable EXE:

```powershell
Start-Process "C:\Users\akash\workplace\jarvis-agent-workplace\dist\Jarvis Agent Workplace 0.1.0.exe"
```

Run unpacked app:

```powershell
Start-Process "C:\Users\akash\workplace\jarvis-agent-workplace\dist\win-unpacked\Jarvis Agent Workplace.exe"
```

## Known Artifacts

- Portable EXE:
  - `dist\Jarvis Agent Workplace 0.1.0.exe`
- Unpacked app:
  - `dist\win-unpacked\Jarvis Agent Workplace.exe`
- Renderer log:
  - Stored under Electron `app.getPath('userData')` with filename `renderer.log`.
  - Usually somewhere under `%APPDATA%`.

## Current Git Situation

This folder was not originally a Git repository. It has now been initialized with Git.

Current blocker:

- `git commit -m "Save before remote push"` failed because Git author identity is not configured.
- Configure a local identity before committing:

```powershell
git config user.name "Your Name"
git config user.email "your-email@example.com"
```

Important caution:

- `git add .` has already staged a very large set of files, including `node_modules` and build output.
- Before pushing to GitHub, consider adding a `.gitignore` and unstaging generated/dependency folders from the index.
- Do not delete local dependency/build folders just to clean the commit; remove them from Git tracking only.

Suggested cleanup before the first commit:

```powershell
git rm -r --cached node_modules client/node_modules dist client/dist
git add .gitignore CODEX_HANDOFF.md docs/chat-transcript.txt
git add README.md package.json package-lock.json client electron server
git commit -m "Save before remote push"
```

## GitHub / Codex Transfer Plan

1. Keep this handoff file in the repository.
2. Commit the app source and docs.
3. Push the repository to GitHub.
4. In Codex, open the GitHub repo and ask:

```text
Read CODEX_HANDOFF.md and docs/chat-transcript.txt first. Then inspect the repo and continue from the remaining issues.
```

## Remaining User Inputs Needed

- Git author name.
- Git author email.
- Real GitHub owner/repo name to use instead of `YOUR_ORG/codex`.
- Whether the repo should be public or private.
- Whether `node_modules` and build output should be removed from Git tracking before the first commit.
