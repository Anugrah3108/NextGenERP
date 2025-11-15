# NextGenERP

Lightweight Next.js starter for building an ERP-like app.

## Quick start — clone and run (PowerShell)

Open PowerShell and run:

```powershell
git clone https://github.com/Anugrah3108/NextGenERP.git
cd NextGenERP
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## Prerequisites

- Node.js v18 or newer (LTS recommended)
- npm (bundled with Node) — or use yarn/pnpm/bun if you prefer

To check your Node version:

```powershell
node -v
```

## Available scripts

- npm run dev — start Next.js in development (hot reload)
- npm run build — build production assets
- npm run start — run the production build (after `npm run build`)
- npx tsc --noEmit — run TypeScript typecheck

Use the same commands on macOS/Linux in a POSIX shell (bash/zsh). On Windows PowerShell, the examples above will work as-is.

## Notes about this project

- This project uses the new Next.js App Router (the `app/` directory).
- Styling uses Tailwind CSS (see `app/globals.css`).
- Icons include `lucide-react` (used in `app/page.tsx`).

## Environment variables

If this project later requires environment variables, create a `.env.local` file in the repo root and add keys as needed. Do not commit secrets.

## Troubleshooting

- If `npm install` fails, ensure your Node version meets the prereq and that you have an internet connection.
- If port 3000 is in use, run the dev server with a different port:

```powershell
PORT=3001 npm run dev
```

On PowerShell the `PORT=...` pattern works in recent versions; if it doesn't, run with cross-env or specify the port using Next.js config.

## Contributing

Contributions are welcome. Open issues or PRs against the `main` branch. Keep changes small and focused.

---

If you'd like, I can also add a tiny CONTRIBUTING.md, CI workflow, or update package.json scripts (typecheck, lint) to make development smoother.
