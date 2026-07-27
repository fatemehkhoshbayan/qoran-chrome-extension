# Daily Quran (Chrome extension)

A Manifest V3 browser extension that opens a **side panel** with a Quranic verse (Arabic Uthmani script), **English translation** (always shown), an optional **second translation** from the user’s language preference, **tafsir**, **AI-assisted** reflection, and **Quran Foundation account** features (favorites + settings).

Built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Side panel UI** — toolbar icon opens the panel beside the current page.
- **Verse navigation** — random verse by default; **prev** / **next** walk the Quran in order.
- **Dual translations** — English is always primary; if the user picks another language in Settings, that translation appears below.
- **Tafsir** — expand commentary when the API provides it.
- **Ask AI** — questions about the current verse (login required); treat AI output as supplementary, not authoritative.
- **Guest mode** — verse, navigation, and tafsir work without login.
- **Login with Quran.com** — OAuth2 + PKCE via the backend; the extension only stores an opaque session token.
- **Favorites** — heart button syncs ayahs to the Quran.com default collection (login required).
- **Settings** (logged in) — gear toggles Settings; choose **translation language** (saved on the API in Postgres and restored on reopen).
- **Theme toggle** — light / dark.
- **View Favorites** — footer opens `quran.com/profile` when logged in.

## Prerequisites

- Node.js (LTS recommended)
- Companion NestJS backend (`quran-chrome-extension-api`) reachable locally or on Vercel  
  Backend needs QF credentials, **Neon Postgres** (`DATABASE_URL`), and session secret — see the [API README](../quran-chrome-extension-api/README.md). (No Redis/Upstash.)

## Environment variables

Copy `.env.example` to `.env`:

```bash
VITE_API_URL=http://localhost:3000          # no trailing slash; production: https://quran-chrome-extension-api.vercel.app
VITE_EXTENSION_SECRET=your-shared-secret    # must match backend EXTENSION_SECRET
```

No QF OAuth credentials live in the extension — the backend owns them.

## Installation

```bash
npm install
cp .env.example .env   # set VITE_API_URL and VITE_EXTENSION_SECRET
npm run build          # or npm run build:store for Chrome Web Store
```

In **Chrome** / **Edge**: `chrome://extensions` → Developer mode → **Load unpacked** → select the **`dist`** folder.

Use `npm run build:store` (not plain `build`) before uploading to the Store. It verifies `VITE_API_URL` is production (not localhost or a Vercel preview URL).

## Login flow

1. Click **Login** in the header.
2. Extension opens `GET ${VITE_API_URL}/auth/quran/login?state=<uuid>`.
3. Backend redirects to Quran Foundation (PKCE).
4. After consent, backend stores the session and shows a self-closing page.
5. Extension polls `GET /auth/quran/session/<uuid>` until it receives `{ sessionToken, user }`, then saves the token in `chrome.storage.local`.
6. Later requests send `x-session-token` automatically (axios interceptor).

## Settings & translation preference

1. While logged in, open **Settings** (gear). Click again to close.
2. **Translation language** → pick a language.
3. Preference is saved with `PUT /user/preferences` and loaded with `GET /user/preferences` on next open.
4. Reading view always shows **English**, then the preferred language when it differs from English.

## Usage

- Open the **Daily Quran** side panel from the toolbar.
- Navigate with **prev** / **next**; guests can read without logging in.
- Log in to use favorites, Ask AI, and Settings.
- **View Favorites** (footer) opens your Quran.com profile.
- **Logout** clears the local session and returns to guest mode.

## Chrome Web Store submission

1. Set production `.env`:
   - `VITE_API_URL=https://quran-chrome-extension-api.vercel.app`
   - `VITE_EXTENSION_SECRET` = production `EXTENSION_SECRET`
2. On the API (Vercel), set `EXTENSION_ID` to the published Store ID (`diilngbfimlnkdbabjhadnblkhfbfcge` for Daily Quran).
3. Run `npm run build:store` and zip the **`dist`** contents.
4. Reviewer notes tip: toolbar icon opens a **side panel** (not a popup); verse loads automatically; Show Tafsir / Ask AI sit below the verse.

## Development

```bash
npm run dev            # Vite UI (point VITE_API_URL at local or prod API)
npm run build          # typecheck + dist/
npm run lint
npm run prettier       # format
npm run check-format
```

Source is under `src/`. Extension assets and `manifest.json` live in `public/` and are copied into `dist/` on build.

Workspace tip: open the parent `Daily-quran` folder (or keep `.vscode/settings.json` at that root) so format-on-save applies; nested package `.vscode` alone is ignored when the parent is the workspace root.

## Contributing

Pull requests and suggestions are welcome. For larger changes, open an issue first to align on scope.
