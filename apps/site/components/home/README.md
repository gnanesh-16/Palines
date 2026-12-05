# Palines Homepage & Workspace

The primary landing page (`/` -> `components/home/homepage.tsx`) presents Palines, the personal agent with its own computer that asks before it acts, alongside interactive views (`Features`, `Use cases`, `Integrations`, `Contact`), 16 app integrations, changelog, and FAQs.

## Structure

- `homepage.tsx` — Top-level homepage shell managing active view (`home`, `features`, `usecases`, `integrations`, `contact`), integration connections, mobile popover navigation, and toast feedback.
- `sections/` — Dedicated components per page section:
  - `home-header.tsx` — Brand wordmark, view navigation, mobile popover menu, theme switcher, and CTA.
  - `hero-section.tsx` — Hero headline, scribble underline, inline app badges, and primary/secondary CTAs.
  - `features-section.tsx` & `capabilities-grid.tsx` — Animated feature cards and 10-item capabilities grid.
  - `use-cases-section.tsx` — Four numbered task workflows.
  - `contact-section.tsx` & `integrations-section.tsx` — WhatsApp/Telegram contact cards and 16 interactive app integration toggles.
  - `changelog-section.tsx` — Latest release card (`v0.9.0`) and release history rows.
  - `faq-section.tsx` — Accessible `<details>` accordion FAQ section.
  - `cta-section.tsx` & `home-footer.tsx` — Final CTA and site footer.
- `palines-data.ts` & `palines-icons.tsx` — Typed data and SVG icon primitives.
- `home.css` — Light/dark theme tokens, layout styles, and keyframe animations.

The `/app` route (`components/app/palines-workspace.tsx`) provides the 6-step onboarding flow and interactive local chat workspace persisted in `localStorage` under `palines-cj-v2`.
