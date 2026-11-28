# Project Agent Skills

These skills are installed at project scope in `.agents/skills/`. GitHub Copilot supports this shared project skill directory. After adding the skills, reload the Copilot skills list or start a new Copilot session.

## Instruction priority

Apply the project's `AGENTS.md` and the user's explicit instructions first. User-provided design references remain the primary visual specification. Skills supply focused implementation and review guidance; they do not authorize a design direction, override an approval gate, or justify work outside the current task. In particular, `frontend-design` is used within the approved creative brief and may not choose final branding or typography on its own.

## Installed skills

| Skill | Source | Responsibility | Activate when |
| --- | --- | --- | --- |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills), `skills/frontend-design` | Distinctive frontend composition, visual hierarchy, typography, copy, and design critique. | Building or reshaping UI after the user approves that design task; first review the supplied references and approved brand direction. |
| `react-best-practices` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills), `skills/react-best-practices` (upstream skill ID: `vercel-react-best-practices`) | React and Next.js performance guidance, including data flow, bundling, rendering, and state. | Writing, reviewing, or refactoring React components, routes, data fetching, or performance-sensitive code. |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills), `skills/web-design-guidelines` | UI quality review covering accessibility, interaction, motion, content, localization, and performance. | Reviewing implemented UI, accessibility, UX, or design quality. Read the bundled `references/command.md` before each review. |
| `gsap-core` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills), `skills/gsap-core` | GSAP tweens, easing, responsive behavior, and reduced-motion handling. | Implementing or reviewing core GSAP animations. |
| `gsap-timeline` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills), `skills/gsap-timeline` | Sequencing and coordinating animation with GSAP timelines. | Building multi-step or choreographed animation. |
| `gsap-scrolltrigger` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills), `skills/gsap-scrolltrigger` | Scroll-linked animation, pinning, scrubbing, horizontal storytelling, and refresh/cleanup. | Implementing scroll-driven motion or ScrollTrigger behavior. |
| `gsap-react` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills), `skills/gsap-react` | React lifecycle integration, scoped targets, client-only animation, and cleanup. | Implementing GSAP in React or Next.js. Prefer `useGSAP()` when `@gsap/react` is available; otherwise use a scoped `gsap.context()` and always revert it during cleanup. |
| `gsap-performance` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills), `skills/gsap-performance` | Smooth animation, compositor-friendly properties, efficient updates, and scroll performance. | Profiling or optimizing animation performance. |

## Integration notes

- Installed with the Skills CLI as project copies for GitHub Copilot; no skill is installed globally.
- No application dependency was added for this integration. `gsap` is already present; `@gsap/react` is not. The official React skill documents the scoped `gsap.context()` cleanup pattern as the fallback when `useGSAP()` is unavailable.
- Skills are guidance loaded when relevant. Do not preload every skill for unrelated tasks or install other skills implicitly.
