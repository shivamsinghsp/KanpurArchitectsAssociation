# UI/UX Refinement — Implementation Phases

**Project:** Kanpur Architect Association  
**Type:** Refinement & optimization pass (not redesign, not feature expansion)  
**Constraint:** Preserve information architecture, business logic, APIs, database structure, and user flows.

---

## Scope Guardrails

### In scope
- Fix UI inconsistencies (colors, typography, spacing, radius, shadows)
- Responsive layout fixes (overflow, wrapping, mobile/tablet admin shell)
- Accessibility improvements on existing elements (contrast, focus, ARIA, keyboard)
- Performance optimization of existing assets and components (images, fonts, lazy loading)
- Polish existing animations and add `prefers-reduced-motion` safeguards
- Replace broken styling (e.g. undefined `lime` tokens on `/architects` and admin)
- Bug fixes required for existing routes to work or look correct
- SEO metadata completion for **existing** public routes only
- Code quality: dedupe utilities, consistent patterns, remove dead imports

### Out of scope (do not implement)
- New pages, sections, nav items, dashboards, or workflows
- Search/filter/pagination on members (new functionality)
- Multi-step registration wizard, save draft, profile completeness bar
- Testimonials, blog, gallery, committee modules
- Dark mode toggle, notification bell, bulk actions, CSV export
- CMS wiring (new backend integration beyond existing mock UI polish)
- New carousels, videos, or homepage sections

> **Note:** `website_audit_report.md` contains feature proposals. This refinement pass follows the constraints above, not that expansion list.

---

## Phase 0 — Baseline & Token Foundation

**Goal:** Establish a single source of truth for the *existing* warm neutral design language before touching pages.

**Duration estimate:** 1 session  
**Risk:** Low

### Tasks
1. **Audit token usage** — Map all hardcoded hex values (`#B78B5A`, `#E5B869`, `#A89292`, `#F5F3EE`, `#F5F0EB`, `#867C7D`, `#1a3a4a`, `lime`) to semantic Tailwind tokens in `globals.css`.
2. **Normalize accent colors** — Consolidate `#E5B869` and `#B78B5A` into `--bronze`; map `#A89292` to a `--rose` or `--graphite-muted` token (no new palette — merge into existing).
3. **Define spacing scale** — Document 8pt grid mapping in CSS/Tailwind theme: 8, 16, 24, 32, 40, 48, 64, 80, 96.
4. **Typography scale** — Lock display/body/label sizes as reusable utility classes or documented conventions (no font family changes unless fixing inconsistency with loaded fonts).
5. **Fix undefined `lime`** — Map admin/architects legacy `text-lime` / `bg-lime` to `bronze` or `primary` tokens (visual fix only).
6. **Create shared utility classes** — e.g. `.section-padding`, `.label-caps`, `.card-surface` in `globals.css` to reduce one-off arbitrary values (refactor existing patterns, not new components).

### Exit criteria
- [ ] All theme colors resolve (no broken Tailwind classes)
- [ ] Spacing and type conventions documented in this file's appendix
- [ ] `npm run build` passes

### Files likely touched
- `src/app/globals.css`
- `src/app/layout.tsx` (font variable cleanup if needed)

---

## Phase 1 — Global Shell (Header, Footer, Layout, Error Pages)

**Goal:** Every page shares consistent navigation, footer, and error treatment.

**Duration estimate:** 1–2 sessions  
**Risk:** Low–medium (nav scroll behavior affects all pages)

### Tasks

#### Header (`Header.tsx`)
- Fix active state for nested routes (e.g. `/events/[id]` highlights Events)
- Add visible `focus-visible` rings on nav links and hamburger
- Add `aria-expanded` on mobile menu toggle
- Improve mobile drawer: Escape to close, focus return to toggle (no new nav links)
- Review scroll-hide behavior — tune threshold or disable if it harms UX (refinement, not redesign)
- Align padding to 8pt grid (`px-6` → consistent `px-8` / `px-16`)

#### Footer (`Footer.tsx`)
- Replace "Loading..." flash with skeleton or empty fallback text from settings
- Fix social links when settings are empty (disable or hide instead of `href="#"`)
- Normalize typography and spacing with tokens
- Verify responsive grid at 320–430px (no overflow)

#### Root layout (`layout.tsx`)
- Verify `main` landmark semantics
- Ensure metadata base is set for canonical/OG on existing routes (Phase 6 may extend)

#### Error pages (`not-found.tsx`, `error.tsx`, `global-error.tsx`)
- Unify visual language (same card radius, button style, spacing)
- Add home link on `global-error.tsx` (missing today)
- Fix contrast on `text-gray-500` in error states

### Exit criteria
- [ ] Header/footer visually identical in spacing/tokens across all public pages
- [ ] Mobile nav keyboard-accessible
- [ ] No unnamed link failures on footer social icons
- [ ] Error pages match design system

### Files likely touched
- `src/components/layout/Header.tsx`
- `src/components/layout/Footer.tsx`
- `src/app/layout.tsx`
- `src/app/not-found.tsx`
- `src/app/error.tsx`
- `src/app/global-error.tsx`

---

## Phase 2 — Public Marketing Pages

**Goal:** Polish each existing public page without adding sections or changing content structure.

**Duration estimate:** 3–4 sessions  
**Risk:** Medium (homepage performance)

### 2A — Homepage (`/`)

| Section | Refinement focus |
|---------|------------------|
| `HeroSection` | LCP: optimize hero image loading; reduce animation cost; fix contrast on gold text; align Est. year with About copy (1984 vs 1995 — pick correct one from content) |
| `FounderShowcase` | Fix excessive viewport height (`min-h-screen` / `100vh`); spacing grid |
| `LeadershipShowcase` | Token alignment; card hover consistency |
| `AdBanner` | Add pause on hover/focus for carousel a11y; spacing |
| `WelcomeSection` | Slow carousel interval or respect reduced motion; typography |
| `VisionaryArchitects` | **Replace off-brand teal gradient** with existing charcoal/bronze palette |
| `CTASection` | Button/link token alignment |
| `EventsGrid` (embedded) | Calendar cell sizing on mobile; focus states on controls |

### 2B — Members (`/members`, `/members/[id]`)

- Reduce hero `min-h-[107vh]` overflow
- Member cards: consistent padding, hover states, image `next/image` where `<img>` used
- Alphabet index: sticky offset aligned with header height
- Profile page: typography hierarchy, sidebar spacing, contrast on labels
- Empty state copy styling only (no new illustration system)

### 2C — Membership (`/membership`)

- Hero section responsive height fixes (`lg:h-screen` overflow on short laptops)
- Registration form: spacing, label consistency, focus rings, error block styling
- **Do not** split into multi-step wizard — improve single-page layout density only
- Image cropper modal: replace `alert()` with inline error (existing pattern)

### 2D — Events (`/events`, `/events/[id]`)

- Hero gradient consistency with other dark heroes
- `EventsGrid` / calendar: mobile overflow, button touch targets (min 44px)
- Event detail: spacing, metadata row alignment, image gallery polish

### 2E — Contact (`/contact`)

- Typewriter animation: respect `prefers-reduced-motion` (show static headline)
- Form field focus/contrast alignment with login page
- Contact info cards: consistent icon sizing and padding

### 2F — Leadership pages (`/president`, `/general-secretary`)

- Long-form typography: add subheading rhythm via existing heading styles only
- Image aspect ratio and spacing on mobile
- Back link consistency with member profile pages

### 2G — Legacy route polish (`/architects`, `/architects/[slug]`)

- **Bug fix:** Align styling with members directory (remove broken `lime` theme)
- **Bug fix:** Verify slug/id lookup works for existing links (no new directory features)
- Match mock/stub page visuals to site palette; do not add live search

### Exit criteria
- [ ] No off-palette gradients or undefined color classes on public pages
- [ ] All public pages pass visual review at 320, 768, 1024, 1440
- [ ] Homepage LCP measurably improved (target < 4s locally before Phase 5 push)

---

## Phase 3 — Auth & Member Portal

**Goal:** Login, password reset, and dashboard feel as polished as marketing pages.

**Duration estimate:** 1 session  
**Risk:** Low

### Tasks
- Unify auth card styling (radius, shadow, padding) across login / forgot / reset
- Consistent input focus states (remove bare `focus:outline-none`)
- Dashboard header spacing; logout button alignment
- `ArchitectProfileForm`: field grid responsive fixes, label typography, `<img>` → `next/image` where applicable
- Loading/submitting states: consistent spinner placement (no new notification system)

### Files likely touched
- `src/app/login/page.tsx`
- `src/app/forgot-password/page.tsx`
- `src/app/reset-password/page.tsx`
- `src/app/dashboard/page.tsx`
- `src/components/dashboard/ArchitectProfileForm.tsx`

---

## Phase 4 — Admin Panel Refinement

**Goal:** Admin matches public design language and works on tablet/mobile widths.

**Duration estimate:** 2–3 sessions  
**Risk:** Medium (layout refactor)

### Tasks

#### Shell responsiveness (bug fix tier)
- Collapsible sidebar or horizontal scroll wrapper below `lg` breakpoint
- Reduce double padding (`layout p-10` + page `p-10`)
- Admin header: responsive title truncation; bell icon `aria-label`

#### Visual consistency
- Replace all `lime` accents with bronze/charcoal tokens
- Dashboard stat cards: unify caption colors (`text-lime`, `text-blue-500`, `text-error` → semantic tokens)
- DataTable: horizontal scroll on small screens; consistent row hover

#### Forms & actions (no new workflows)
- Replace `alert()` / `confirm()` with **existing inline error/success patterns** or minimal ShadCN Dialog for destructive confirms (same actions, better UX)
- Admin form pages: section heading spacing, input alignment
- CMS page: polish mock UI styling only — **do not wire DB**

#### Per-module pass
| Route | Focus |
|-------|-------|
| `/admin` | Stat card spacing, typography |
| `/admin/architects` (+ new/edit) | Form layout, image cropper, table |
| `/admin/events` (+ new/edit) | Form layout, date picker styling |
| `/admin/founders` (+ new/edit) | Consistent with architects forms |
| `/admin/ads` (+ new/edit) | Preview card spacing |
| `/admin/applications` | Card layout mobile stack; document link styling |
| `/admin/inquiries` | Table readability |
| `/admin/settings` | Form grid responsive |
| `/admin/login` | Match public auth styling |

### Exit criteria
- [ ] Admin usable at 768px width without horizontal page scroll
- [ ] Zero `lime` class references
- [ ] Zero `alert()` calls (replace with in-UI feedback)

---

## Phase 5 — Accessibility & Motion

**Goal:** WCAG AA on existing UI; motion respects user preferences.

**Duration estimate:** 1–2 sessions  
**Risk:** Low

### Tasks
1. Fix all Lighthouse `color-contrast` failures (bronze on beige, white/70 on dark overlays)
2. Ensure every icon-only button has accessible name (`aria-label`)
3. Add skip-to-content link (single anchor — not a new feature, a11y requirement)
4. Calendar/grid interactive cells: proper button semantics where clickable
5. Global `@media (prefers-reduced-motion: reduce)` — disable or simplify framer-motion entrances
6. Focus trap review on mobile menu and modals (ImageCropperModal)
7. Form labels: verify `htmlFor` / `id` pairing on custom inputs

### Exit criteria
- [ ] Accessibility Lighthouse ≥ 95 on homepage, members, membership
- [ ] No critical axe violations on primary flows

---

## Phase 6 — Performance & SEO (Existing Routes)

**Goal:** Faster loads and complete metadata for routes that already exist.

**Duration estimate:** 1–2 sessions  
**Risk:** Low

### Performance
- Audit `priority` prop usage — only true LCP candidate
- Convert remaining public `<img>` to `next/image` with sizes
- Dynamic import heavy client sections below fold (already partial on home)
- Add `loading.tsx` for dynamic routes (`members`, `dashboard`, `events/[id]`) — skeleton only, no new UI
- Font subsetting / reduce loaded weights if unused

### SEO (metadata only — no new pages)
- Add `metadataBase` in root layout
- Extend `generateMetadata` on existing dynamic routes: OpenGraph title/description/image
- Add `robots.ts` and `sitemap.ts` for **existing** route list only
- Optional JSON-LD for Organization on homepage (structured data for existing content)

### Exit criteria
- [ ] Homepage LCP < 2.5s on production build (local Lighthouse)
- [ ] Performance Lighthouse ≥ 85 (stretch 95 with asset compression)
- [ ] All public routes have title + description

---

## Phase 7 — Code Quality & Final Consistency Pass

**Goal:** Clean codebase; zero visual regressions.

**Duration estimate:** 1 session  
**Risk:** Low

### Tasks
1. Remove unused imports and dead commented blocks
2. Dedupe `cropImage.ts` (keep one canonical path)
3. Resolve Mongoose duplicate index warning (non-breaking schema fix)
4. Align duplicate model paths where safe (document only if risky)
5. ESLint pass on touched files
6. **Full visual regression walkthrough** (see `UI_REFINEMENT_WALKTHROUGH.md`)
7. Update `UI_REFINEMENT_CHANGELOG.md` with final summary

### Exit criteria
- [ ] `npm run build` clean
- [ ] `npm run lint` clean on touched files
- [ ] Changelog complete for every section
- [ ] Second-pass audit finds no P0/P1 issues

---

## Phase Dependency Graph

```
Phase 0 (Tokens)
    ↓
Phase 1 (Global Shell)
    ↓
Phase 2 (Public Pages) ──→ Phase 5 (A11y/Motion)
    ↓                           ↑
Phase 3 (Auth/Portal) ──────────┤
    ↓                           │
Phase 4 (Admin) ────────────────┤
    ↓                           │
Phase 6 (Perf/SEO) ─────────────┘
    ↓
Phase 7 (Final Pass)
```

---

## Appendix — Token & Spacing Reference (Target State)

### Colors (semantic)
| Token | Value | Usage |
|-------|-------|-------|
| `charcoal` | `#4A4646` | Primary text, dark surfaces |
| `graphite` | `#867C7D` | Secondary text, borders |
| `bronze` | `#B78B5A` | Accent, CTAs, active nav |
| `bronze-light` | `#E5B869` | Hero gold highlights (use sparingly) |
| `rose` | `#A89292` | Footer accents, secondary emphasis |
| `surface-alt` | `#F5F3EE` | Auth/dashboard alt background |
| `ivory` | `#FAFAF8` | Page background |
| `beige` | `#F5F0EB` | Section alt background |
| `stone` | `#E5E4E2` | Dividers |

### Spacing (8pt)
| Class | px | Use |
|-------|-----|-----|
| `2` | 8 | Tight gaps |
| `4` | 16 | Component internal |
| `6` | 24 | Card padding mobile |
| `8` | 32 | Card padding desktop |
| `12` | 48 | Section gap small |
| `16` | 64 | Section gap medium |
| `20` | 80 | Section gap large |
| `24` | 96 | Hero padding |

### Typography
| Role | Size (mobile → desktop) | Weight |
|------|-------------------------|--------|
| Display H1 | 42 → 72 | Display, uppercase |
| Section H2 | 32 → 48 | Display |
| Card H3 | 20 → 24 | Display |
| Body | 14 → 16 | Sans, light/normal |
| Label | 11px caps | Sans, bold, tracking 0.15em |

---

## Tracking

All implemented changes are logged in **`UI_REFINEMENT_CHANGELOG.md`** by section and phase.
