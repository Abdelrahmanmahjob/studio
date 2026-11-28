# Creative Studio Project Instructions

## Project
- Build a premium photography and film production studio website based in Saudi Arabia.
- Use Next.js App Router, React, strict TypeScript, and Tailwind CSS. GSAP/ScrollTrigger handle coordinated and scroll-led storytelling; Framer Motion handles component and UI interactions. Do not let both control the same element.
- Support English and Arabic with localized content, metadata, correct `lang` and `dir`, and intentionally designed RTL composition and motion.

## Architecture and design
- Keep components focused and typed. Prefer Server Components; use Client Components only for interactivity. Avoid `any`, oversized files, duplicate logic, and unnecessary abstractions or dependencies.
- Keep brand colors, typography, spacing, layout, and motion in centralized semantic CSS tokens. Do not choose or change final branding without the user's direction.
- Use semantic HTML, keyboard-accessible interactions, visible focus, meaningful image alternatives, and reduced-motion support. Design each viewport intentionally; optimize images, media, rendering, and animation.
- Treat user-provided visual references as specifications. Analyze them before implementing and preserve their visual direction.
- Add localized metadata and maintain SEO, accessibility, and performance as pages are developed.

## Motion
- Use GSAP for timelines, ScrollTrigger, parallax, pinning, and coordinated storytelling; use Framer Motion for menus, component states, and UI transitions; use CSS for simple transitions.
- Give motion a clear purpose, prefer transform/opacity, account for mobile and reduced motion, and clean up GSAP contexts and ScrollTriggers.

## Workflow and approval gate
- Work on one clearly defined task at a time. First inspect the project, briefly explain the task, implement only that task, and verify it.
- Report what changed, files touched, checks performed, issues, and the next logical task. Then stop and wait for explicit user approval before starting any next task.
- If the user asks for changes, change only the current task until approved. A task list is for tracking; it is not approval to proceed.
- Preserve existing user files and assets. Never overwrite or delete them without permission.

## Current foundation
- Localization is configured in `src/i18n` with `en` and `ar`; route handling uses the Next.js 16 `proxy.ts` convention.
- The design tokens in `src/app/globals.css` are neutral scaffolding only. Studio branding, final font selection, and page designs require a later approved task.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
