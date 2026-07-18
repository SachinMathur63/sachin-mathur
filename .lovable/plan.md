## Goal
Ship an enterprise-grade portfolio for Sachin with a Lovable Cloud-backed admin dashboard (CRUD + resume/photo upload), installable PWA, 3D project showcase, and refined AI assistant.

## Phase 1 — Backend (Lovable Cloud)
1. Enable Lovable Cloud.
2. Migrations (schema + GRANTS + RLS):
   - `experiences`, `education`, `projects` (with `sort_order`), `certifications`, `skills_groups` — public SELECT for anon; INSERT/UPDATE/DELETE only for admins.
   - `app_role` enum + `user_roles` table + `has_role()` security-definer function (per user-roles knowledge).
   - Storage bucket `portfolio-assets` (public read) for resume PDF and profile image; RLS: admins write, public read.
3. Seed data via migration: all current content (experience at AFLIX, education, 5 projects including Health Hub Pro, 7 certifications, skills groups).
4. Auth: email/password + Google. Admin route gated by `has_role('admin')`.

## Phase 2 — Admin Dashboard
- `/auth` public login page.
- `/_authenticated/admin` protected route with tabs (Experience / Education / Projects / Certifications / Assets).
- CRUD forms with react-hook-form + zod validation.
- Drag-and-drop project reordering (dnd-kit) writing `sort_order`.
- File uploads for resume PDF + profile image via Supabase Storage; public URLs bound to Hero/FAB/Footer download triggers.

## Phase 3 — Public Portfolio Upgrades
- Convert `index.tsx` to fetch content via server functions (public read via publishable client) — SSR-safe.
- Add Health Hub Pro project card with Challenge/Solution structure; update LinkedIn URL; expanded skills matrix (5 groups).
- **3D project showcase**: mouse-tracked tilt (framer-motion) with neon pulsing accent borders on featured cards; toggle to switch to horizontal inertial marquee (reuse Embla or custom).
- AI vector placeholder canvas for projects lacking images (SVG gradient mesh + tech icons).
- Refined AI assistant: bespoke SVG avatar (geometric hex/spark, no chat bubble); guardrails in system prompt for off-topic/repetition handling.
- Typewriter, cursor glow, FAB menu, testimonials carousel — already in place, polish only.

## Phase 4 — PWA + SEO + Analytics
- Add `public/manifest.webmanifest` + app icons; link tags in `__root.tsx`. Manifest-only (no service worker).
- Head metadata per route: about/projects/contact all as anchors on `/` so single route head is sufficient; add JSON-LD Person schema, sitemap.xml, robots.txt.
- Analytics: lightweight `analytics_events` table + `logEvent` server fn tracking `resume_download`, `project_click`, `contact_submit`. Admin dashboard shows counts.

## Technical Notes
- Client: React + TS + Tailwind + shadcn + framer-motion + dnd-kit + react-hook-form + zod.
- Cursor glow uses `will-change: transform` + `pointer: fine` guard (already done).
- 3D tilt: `useMotionValue` + `useTransform` on rotateX/rotateY, clamp to ±8°, disabled on touch.
- Neon pulse: CSS keyframe on `box-shadow` with accent color, only on `featured=true` cards.
- Marquee toggle: single state + AnimatePresence; marquee uses `animation: scroll 40s linear infinite` with paused-on-hover.

## Deliverables Per Turn
Given the scope (~15–20 files new/edited), I'll ship in two turns:
- **Turn A (this one):** Enable Cloud, migrations + seed, auth pages, admin dashboard, storage bucket, server fns, wire index.tsx to DB, LinkedIn/Health Hub Pro data updates.
- **Turn B:** 3D tilt + marquee toggle, PWA manifest, AI vector placeholder, refined AI avatar + guardrails, analytics events, sitemap/robots/JSON-LD.

Confirm and I'll start Turn A.