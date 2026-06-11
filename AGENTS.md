# Repository Guidance

Before making changes, read `CODEX_HANDOFF.md` and `docs/chat-transcript.txt`.

This project is a React + Vite + Express + Electron desktop app. Keep changes focused and verify desktop packaging behavior when edits affect Electron, Vite asset paths, or build scripts.

Do not intentionally commit `node_modules`, generated build output, caches, logs, or packaged executables unless the user explicitly asks for those artifacts to be versioned.
