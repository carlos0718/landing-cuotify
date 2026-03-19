# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start dev server (Turbopack, outputs to .next/dev)
npm run build    # Production build (Turbopack by default)
npm run start    # Start production server
```

No `next lint` — it was removed in Next.js 16. Run ESLint directly if needed.

## Stack

- **Next.js 16.2** (App Router) + **React 19.2** + **TypeScript**
- **Tailwind CSS v4** — imported via `@import "tailwindcss"` in `globals.css`, not the old `@tailwind` directives
- No test framework configured

## Architecture

Single-page marketing landing for "Cuotify" (Argentine personal finance app). All content is in Spanish (Argentine).

`app/page.tsx` is the only route. It renders a fixed `<nav>` inline, then composes five section components from `components/`:

```
Hero → Features → Screenshots → Faq → Footer
```

`app/layout.tsx` sets the root `<html lang="es">` with Inter font and global metadata. `app/globals.css` defines CSS variables (`--primary`, `--background`, `--surface`, `--foreground`, `--muted`) that map to the dark indigo theme.

## Key Next.js 16 Breaking Changes

These differ from prior training data — check `node_modules/next/dist/docs/` for full details:

- **Async Request APIs**: `cookies()`, `headers()`, `params`, `searchParams` are now fully async — synchronous access removed. Always `await` them.
- **`middleware` → `proxy`**: Rename `middleware.ts` to `proxy.ts`; export `proxy` instead of `middleware`. The `edge` runtime is not supported in `proxy`.
- **Turbopack default**: `next dev` and `next build` both use Turbopack. Custom `webpack` config causes build failure — use `--webpack` flag to opt out.
- **`next lint` removed**: Use `eslint` CLI directly; `next build` no longer runs linting.
- **`serverRuntimeConfig`/`publicRuntimeConfig` removed**: Use `process.env` / `NEXT_PUBLIC_` env vars.
- **Parallel routes**: All `@slot` parallel routes now require an explicit `default.js`.
- **`next dev` outputs to `.next/dev`** (separate from `.next/` used by `next build`).
- **`next/image`**: `images.domains` is deprecated — use `images.remotePatterns`. Local images with query strings require `images.localPatterns.search` config.
