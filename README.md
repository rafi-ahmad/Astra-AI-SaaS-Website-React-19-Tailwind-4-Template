# Astra AI SaaS Website

A standalone React 19 + TypeScript + Vite project, converted from a Replit
pnpm-workspace export. Uses Tailwind CSS 4, shadcn/ui, Radix UI, Lucide
icons, Motion (the successor to Framer Motion), React Hook Form, and Zod.

## What changed from the Replit export

- Removed the pnpm workspace/monorepo layout (`pnpm-workspace.yaml`,
  `catalog:`/`workspace:*` versions, the unused `@workspace/api-client-react`
  package reference).
- Removed Replit-only Vite plugins (`@replit/vite-plugin-cartographer`,
  `@replit/vite-plugin-dev-banner`, `@replit/vite-plugin-runtime-error-modal`)
  and the required `PORT` / `BASE_PATH` env vars the old `vite.config.ts`
  demanded.
- Replaced `framer-motion` with the `motion` package (its current name);
  the one usage in `App.tsx` now imports from `motion/react`.
- Flattened `package.json` into normal `dependencies`/`devDependencies`
  with pinned real version numbers instead of `catalog:`.
- Self-contained `tsconfig.json` (no longer extends a monorepo-root config).
- Everything now installs and runs with plain **npm** — no pnpm required.

## Setup

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the production build
npm run typecheck # run TypeScript without emitting
```

## Notes

- If `npm install` complains about peer dependency versions, add
  `--legacy-peer-deps` once — the packages here are current as of the time
  this was assembled, but check for updates if it's been a while.
- The project uses Tailwind CSS v4 (CSS-first config, no `tailwind.config.js`
  needed) — theme tokens live in `src/index.css`.
