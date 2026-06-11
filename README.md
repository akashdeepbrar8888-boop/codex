# Jarvis Agent Workplace

A futuristic AI Agent Workplace dashboard with a premium neon cyber UI.

## Setup

From `jarvis-agent-workplace`:

```bash
npm install
npm run install-all
```

## Run

Start both backend and frontend:

```bash
npm run dev
```

Open the Vite app at:

```bash
http://localhost:5173
```

## Desktop app

This project now includes an Electron wrapper so you can run Jarvis as a desktop application.

### Run in development mode

From `jarvis-agent-workplace`:

```bash
npm install
npm run desktop:dev
```

This will start the backend API, the Vite frontend, and launch the Electron desktop window.

### Build a packaged desktop app

```bash
npm install
npm run desktop:build
```

After build completes, the packaged app will be available in `dist/`.

## Project structure

- `server/` - Express mock API
- `client/` - React + Vite + Tailwind frontend
- `client/src/` - app source
- `client/src/components/` - reusable UI blocks
- `client/src/pages/` - app pages
