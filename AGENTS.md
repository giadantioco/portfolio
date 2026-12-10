<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio — Giada Antioco

Personal portfolio of an aspiring developer, with a keen eye on design.
Live at giadaantioco.it. Static export (`output: 'export'` in next.config.ts):
no server code, no API routes, no server actions.

## V4 redesign (branch feat/redesign-v4)

We are rebuilding the site from an HTML prototype (skin "original").

- Reference prototype: `.scratch/v4/prototype.html`. Spec: `.scratch/v4/spec.md`
- New sections go in `app/_components/` (private folder, not a route).
  Old sections in `app/components/` stay untouched until the final cleanup ticket.
- Reuse existing atoms (`LinkButton`, `SkillBadge`) and hooks before writing new ones.
- `app/page.tsx` mounts the new sections one by one, replacing the old ones.
- Server components by default. `"use client"` only for state, events, canvas, three.js.
- Translate prototype CSS into Tailwind classes and theme tokens, don't copy raw CSS.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript 5
- Tailwind CSS 4: theme tokens live in `app/styles.css` (`@theme`), there is no tailwind.config
- Animations: `motion` (import from "motion/react"), CSS @keyframes for simple loops.
  Lottie is being removed in V4: don't use it in new components.
- 3D: three.js is planned for one component (BlobScene) only. Ask before installing it.
- Fonts: Syne (`font-display`), DM Mono (`font-mono`) via next/font

## Structure

- `app/components/atoms/` → small reusable pieces (LinkButton, SkillBadge), exported from `atoms/index.ts`
- `app/components/` → page sections (Hero, Skills, Contact, Footer…)
- `app/components/projects/` → projects carousel + data files
- `app/hooks/` → custom hooks
- `.scratch/` → backlog, specs and tickets (gitignored, local only)
  Note: the ButtonCTA spec/tickets refer to `ButtonCTA.tsx`, now renamed `LinkButton.tsx`.

## Code conventions

- Use only the theme colors in `app/styles.css` (`@theme`): no new hex values in components
- Tailwind classes only; add CSS to `styles.css` only if Tailwind can't do it
- If the same class string repeats, make it an atom in `components/atoms/`
- Variant styles in a const map (see `VARIANT_STYLES` in LinkButton.tsx)
- Mobile-first, check every change at mobile and desktop widths
- Mobile full-height sections: prefer dvh (`h-dvh` / `min-h-dvh`) over 100vh
- No `@ts-ignore`, no `any`
- No new dependencies without asking first

## Naming

- Booleans: is/has/show (isOpen, hasCaseStudy, showMenu)
- Functions: start with a verb (scrollToProjects, getProject)
- Callback props: on + event (onClose, onLoaded); refs: name + Ref (heroRef)
- Fixed constants: UPPER_CASE (VARIANT_STYLES)
- No abbreviations: caseStudy, not cs

## Images & assets

- Optimize images before adding them (WebP for photos, no heavy GIFs)
- `public/` is organized by type with prefixed names: `icons/icon_github.svg`, `projects/project_jpp.webp`
- Never put data files in `public/` (everything there is publicly downloadable)
- `next/image` needs `images: { unoptimized: true }` because of the static export

## React & animations

- useEffect only to sync with things outside React (libraries, window, timers).
  First check if the browser already does it (e.g. #anchor links)
- Every effect that starts something cleans it up (clearTimeout, clearInterval, stop)
- Never put inline functions in dependency arrays
- Respect reduced motion (MotionConfig reducedMotion="user")

## Accessibility

- Visible focus states on everything clickable
- Meaningful alt text; decorative images and icons get alt="" and aria-hidden
- Each icon link has its own accessible name (aria-label)

## How we work

- I review every change, so keep them small and readable
- One ticket at a time. Read the ticket file in `.scratch/tickets/` before starting
- Touch only the files the ticket needs. If something else looks wrong, tell me, don't fix it
- Prefer the simplest solution; explain anything non-obvious in one line
- Never commit or push: I do that myself

## When you finish a ticket, tell me

1. Which files you changed and why
2. Anything you weren't sure about
3. How I can check it in the browser (what to hover/click, which screen sizes)
4. A suggested commit message (`feat:`, `fix:`, `style:`, `refactor:`, `docs:`)
