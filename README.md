# MORPH AI — Adaptive Workspace Intelligence

MORPH AI is an enterprise payments and operations dashboard that adapts its workspace layout in real time based on natural-language commands. Type what you need — investigate failed transactions, find at-risk customers, triage critical alerts — and the interface restructures itself around your task.

Built with React 19, Vite 8, Express, and the Google Gemini API.

---

## Features

- **Natural-language workspace adaptation** — type a command, Gemini interprets the intent and restructures the dashboard
- **Five workspace modes** — Overview, Transaction Investigation, Customer Intelligence, Urgent Operations, Analytics
- **Safe offline fallback** — deterministic keyword routing when Gemini is unavailable, with full Zod schema validation on every plan
- **Unknown-intent clarification** — unrecognised commands show a clear message instead of silently changing the workspace
- **Accurate adaptation status** — "Adapted by Gemini AI" vs "Adapted using Safe Fallback" always reflects the real source
- **Responsive layout** — 2-column mobile grid, horizontal-scroll tables, hamburger navigation drawer
- **Workspace personalisation** — density toggle, hidden widgets, theme, accessibility options persisted in `localStorage`
- **CSV export** — download the high-value inactive customer list directly from the dashboard

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 8, Tailwind CSS v4 |
| Backend | Node.js, Express 4 |
| AI | Google Gemini API (`@google/genai`) via `gemini-3.5-flash-lite` |
| Schema validation | Zod v4 |
| Language | TypeScript 7 (strict, ESM) |
| Runtime | tsx (server hot-reload in development) |
| Tests | Node.js built-in test runner (`node:test`) |

---

## Project Structure

```
├── server/
│   ├── app.ts            # Express app — /api/health, /api/morph
│   ├── config.ts         # Env var loading and validation
│   ├── geminiService.ts  # Gemini API client, UIPlan schema enforcement
│   ├── index.ts          # Server entry point
│   └── morph.test.ts     # Backend integration tests (11 scenarios)
│
├── src/
│   ├── components/
│   │   ├── AppShell.tsx               # Layout shell, sidebar, mobile nav
│   │   ├── CommandBar.tsx             # Natural-language input + status badge
│   │   ├── AdaptiveWorkspaceRenderer.tsx  # Renders the active workspace mode
│   │   ├── DefaultDashboard.tsx       # Overview mode
│   │   ├── TransactionInvestigation.tsx   # Transaction mode
│   │   ├── CustomerIntelligence.tsx   # Customer mode
│   │   ├── UrgentOperations.tsx       # Urgent mode
│   │   ├── AnalyticsView.tsx          # Analytics mode
│   │   ├── FeedbackBar.tsx            # Per-mode feedback and preferences
│   │   └── ModalsAndDrawers.tsx       # Customise drawer, history modal, morph overlay
│   ├── services/
│   │   ├── morphClient.ts             # Fetch wrapper — Gemini, fallback, unknown-intent detection
│   │   └── morphClient.test.ts        # Frontend unit + integration tests (13 scenarios)
│   ├── shared/
│   │   └── uiPlan.ts                  # Zod schemas and TypeScript types shared by client + server
│   ├── utils/
│   │   └── fallbackPlan.ts            # Deterministic keyword-based fallback router
│   ├── data/
│   │   └── workspaceData.ts           # Static workspace metadata and seed data
│   └── types.ts                       # Shared TypeScript interfaces
│
├── design/                # Original HTML design mockups
├── .env.example           # Environment variable template
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- A [Google AI Studio](https://aistudio.google.com/app/apikey) API key

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file from the template
cp .env.example .env.local
```

### Configuration

Open `.env.local` and set your Gemini API key:

```env
GEMINI_API_KEY="your_actual_key_here"
GEMINI_MODEL="gemini-3.5-flash-lite"
API_PORT="3001"
APP_URL="http://localhost:3000"
```

> **Never commit `.env.local`.** It is listed in `.gitignore`. Keep your API key out of version control and out of chat.

### Run in development

```bash
npm run dev
```

This starts both servers concurrently:
- **Frontend** — http://localhost:3000 (Vite + React)
- **Backend** — http://localhost:3001 (Express + Gemini)

### Verify the backend

```powershell
Invoke-RestMethod http://localhost:3001/api/health
# → { status: "ok" }
```

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start frontend and backend together |
| `npm run dev:client` | Start Vite frontend only |
| `npm run dev:server` | Start Express backend only |
| `npm run build` | Build frontend for production (`dist/`) |
| `npm test` | Run all 24 tests (backend + frontend) |
| `npm run lint` | TypeScript type check (`tsc --noEmit`) |

---

## How It Works

### Request flow

```
User types command
       ↓
CommandBar → requestMorphPlan()
       ↓
POST /api/morph  ←→  Gemini API
       ↓
Zod validates UIPlan schema
       ↓
App.tsx applies plan → mode + layout + components change
       ↓
CommandBar shows "Adapted by Gemini AI" or "Adapted using Safe Fallback"
```

### Fallback routing

When Gemini is unavailable, `buildFallbackPlan` in `src/utils/fallbackPlan.ts` performs deterministic keyword matching across nine branches (overview, customer, urgent, analytics, root-cause, resolution, events, transaction, unknown). Unknown-intent queries return an `overview` plan — the workspace never misdirects the user to a transaction view for an unrelated request. The client signals this as `source: 'unknown_intent'` and shows a clarification message rather than silently resetting the workspace.

### UIPlan contract

Every workspace adaptation — from Gemini or fallback — is validated against `UIPlanSchema` (Zod) before being applied. Invalid plans are rejected and the fallback is used instead. The schema is shared between the server (`server/geminiService.ts`) and the client (`src/services/morphClient.ts`), enforcing the same contract on both sides.

---

## Tests

```bash
npm test
```

```
tests 24   pass 24   fail 0
```

The test suite covers:
- Backend: health endpoint, all workspace modes via Gemini mock, invalid responses, missing API key, timeouts, malformed input
- Frontend: network errors, server errors, Zod rejection of corrupted payloads, fallback intent routing (all 6 categories), unknown-intent detection, false-positive prevention (domain-gated root-cause and analytics phrases), adaptation status label accuracy

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | ✅ | Your Google AI Studio API key |
| `GEMINI_MODEL` | ✅ | Gemini model ID — use `gemini-3.5-flash-lite` |
| `API_PORT` | Optional | Express port in development (default: `3001`) |
| `APP_URL` | Optional | Base URL of the app (default: `http://localhost:3000`) |

---

## GitHub Repository

[github.com/kushagrarajj/SpectoVproject](https://github.com/kushagrarajj/SpectoVproject)
