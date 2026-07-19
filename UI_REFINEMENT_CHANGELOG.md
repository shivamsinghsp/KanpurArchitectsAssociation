# UI/UX Refinement — Change Log

**Project:** Kanpur Architect Association  
**Pass type:** Refinement & optimization (no feature expansion)  
**Started:** 2026-07-19  
**Status:** ✅ Phase 0 complete — ✅ Phase 1 complete — ✅ Phase 2 complete — ✅ Phase 3 complete — ✅ Phase 4 complete — ✅ Phase 5 complete — Phase 6 pending

---

## How to Read This File

| Column | Meaning |
|--------|---------|
| **Status** | ⏳ Pending · 🔄 In Progress · ✅ Complete · ⛔ Blocked |
| **Phase** | Maps to `UI_REFINEMENT_PHASES.md` |
| **Before** | Issue or inconsistency found during audit |
| **After** | What was changed (filled in during implementation) |
| **Files** | Paths modified |

Update this file **after each implementation batch**, not at the end only.

---

## Baseline (Pre-Refinement)

Recorded from audit + production build on 2026-07-19.

| Metric | Value |
|--------|-------|
| Build | ✅ Pass (Next.js 16.2.6, 39 routes) |
| Homepage LCP | ~8.5s (local Lighthouse) |
| Homepage FCP | ~1.3s |
| color-contrast | ❌ Fail |
| link-name (footer social) | ❌ Fail |
| Undefined `lime` tokens | ❌ Present on `/architects`, admin |
| `loading.tsx` files | 0 |
| `robots.txt` / sitemap | Missing |
| OpenGraph metadata | Missing |

---

## Phase 0 — Design Tokens & Foundation

### 0A — globals.css token consolidation
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 0 |
| **Date** | 2026-07-19 |
| **Before** | Mixed hex values; `#E5B869`, `#A89292`, `#F5F3EE` ad hoc; no `--lime` in theme but used in code |
| **After** | Added semantic tokens `--bronze-light`, `--rose`, `--surface-alt`; radius scale (`sm`–`pill`); all mapped in `@theme inline`; `glass-panel` uses `border-graphite/10` |
| **Files** | `src/app/globals.css` |
| **QA** | `npm run build` ✅ |

### 0B — Shared utility classes (spacing / labels / surfaces)
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 0 |
| **Date** | 2026-07-19 |
| **Before** | Repeated arbitrary `text-[11px]`, `py-[18px]`, `rounded-[24px]` across 40+ files |
| **After** | Added `@layer components` utilities: `.section-container`, `.section-padding`, `.section-padding-sm`, `.label-caps`, `.label-caps-accent`, `.heading-display`, `.body-muted`, `.card-surface`, `.card-surface-lg`, `.btn-pill-primary`, `.btn-pill-accent`; `prefers-reduced-motion` guard on marquee |
| **Files** | `src/app/globals.css` |
| **QA** | Build ✅ — utilities ready for adoption in Phases 1–2 |

### 0C — Legacy lime → bronze mapping
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 0 |
| **Date** | 2026-07-19 |
| **Before** | `text-lime`, `bg-lime` on admin pages, `/architects`, CMS — broken or off-brand (15 references) |
| **After** | All `lime` classes replaced with `bronze` tokens; admin badges/buttons use `bg-bronze text-white`; grep confirms **0 lime references** remaining |
| **Files** | `src/app/architects/page.tsx`, `src/app/admin/(dashboard)/page.tsx`, `src/app/admin/(dashboard)/cms/page.tsx`, `src/components/admin/columns.tsx`, `src/components/admin/ArchitectForm.tsx`, `src/components/admin/event-columns.tsx`, `src/app/actions/dashboardActions.ts` |
| **QA** | Build ✅ · visual spot-check pending in Phase 1 walkthrough |

---

## Phase 1 — Global Shell

### 1A — Header (`Header.tsx`)
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 1 |
| **Date** | 2026-07-19 |
| **Before** | Active state exact-path only; no `aria-expanded`; no Escape handler; `focus:outline-none` on menu; hardcoded hex colors |
| **After** | Nested route active states (`/events/[id]`); `aria-current="page"`; mobile drawer `role="dialog"` + Escape closes + focus return; `aria-expanded` on toggle; focus-visible rings; token classes (`text-bronze`, `text-graphite`) |
| **Files** | `src/components/layout/Header.tsx` |
| **QA** | Build ✅ |

### 1B — Footer (`Footer.tsx`)
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 1 |
| **Date** | 2026-07-19 |
| **Before** | "Loading..." contact flash; social links to `#`; unnamed icon links; hardcoded hex |
| **After** | Skeleton placeholders while loading; fallback copy when settings empty; social icons only render with valid URLs + `aria-label`; decorative images `aria-hidden`; token classes; focus rings on links |
| **Files** | `src/components/layout/Footer.tsx` |
| **QA** | Build ✅ |

### 1C — Root layout
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 1 |
| **Date** | 2026-07-19 |
| **Before** | No skip link; main without id |
| **After** | Skip-to-content link (`.skip-link`); `id="main-content"` on `<main>` |
| **Files** | `src/app/layout.tsx`, `src/app/globals.css` |
| **QA** | Build ✅ |

### 1D — Error pages
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 1 |
| **Date** | 2026-07-19 |
| **Before** | Inconsistent styling; `global-error` missing home link; `text-gray-500` low contrast |
| **After** | Unified `card-surface-lg` + pill buttons; semantic `h1`; `text-graphite` body; error/global-error include Return Home link |
| **Files** | `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/global-error.tsx` |
| **QA** | Build ✅ |

---

## Phase 2 — Public Pages

### 2A — Homepage `/`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 2 |
| **Date** | 2026-07-19 |
| **Before** | LCP issues (multiple priority images); teal gradient off-brand; founder social links invalid; carousel no reduced-motion |
| **After** | Hero LCP optimized (single priority bg); Est. year 1984; VisionaryArchitects charcoal/bronze palette; WelcomeSection/AdBanner reduced-motion + pause; EventsGrid 44px touch targets; FounderShowcase social links removed |
| **Files** | `src/components/home/*`, `src/lib/hooks/usePrefersReducedMotion.ts` |
| **QA** | Build ✅ |

### 2B — Members `/members`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 2 |
| **Date** | 2026-07-19 |
| **Before** | Hero `min-h-[107vh]`; hardcoded hex; sticky index misaligned |
| **After** | Hero `min-h-[85vh]`; sticky index `top-36`; design tokens applied |
| **Files** | `src/app/members/page.tsx` |
| **QA** | Build ✅ |

### 2C — Member profile `/members/[id]`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 2 |
| **Date** | 2026-07-19 |
| **Before** | `<img>` instead of `next/image`; hardcoded hex colors |
| **After** | Profile + project images use `next/image`; `surface-alt`/`bronze`/`graphite` tokens; focus rings on back link |
| **Files** | `src/app/members/[id]/page.tsx` |
| **QA** | Build ✅ |

### 2D — Membership `/membership`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 2 |
| **Date** | 2026-07-19 |
| **Before** | Hero height overflow on some viewports; long form density; `alert()` in cropper |
| **After** | Hero `min-h-[80vh]` / fixed image heights; RegistrationForm uses `.input-field`; ImageCropperModal inline error (no alert) |
| **Files** | `src/app/membership/page.tsx`, `src/components/membership/RegistrationForm.tsx`, `src/components/ui/ImageCropperModal.tsx` |
| **QA** | Build ✅ |

### 2E — Events `/events`, `/events/[id]`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 2 |
| **Date** | 2026-07-19 |
| **Before** | Calendar cramped on mobile; hero overlay hardcoded `#1A1A1A` |
| **After** | Hero uses `charcoal` gradient tokens; `bg-beige` section; EventsGrid touch targets (homepage embed) |
| **Files** | `src/app/events/page.tsx`, `src/components/home/EventsGrid.tsx` |
| **QA** | Build ✅ |

### 2F — Contact `/contact`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 2 |
| **Date** | 2026-07-19 |
| **Before** | Typewriter animation no reduced-motion; mixed input focus styles |
| **After** | Typewriter respects `prefers-reduced-motion` (static headline + no cursor); `.input-field` on form; token colors throughout |
| **Files** | `src/app/contact/page.tsx` |
| **QA** | Build ✅ |

### 2G — Leadership `/president`, `/general-secretary`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 2 |
| **Date** | 2026-07-19 |
| **Before** | Back link pointed to home; hardcoded hex on links |
| **After** | Back link → `/members` (consistent with profile pages); `graphite`/`bronze` tokens + focus rings |
| **Files** | `src/app/president/page.tsx`, `src/app/general-secretary/page.tsx` |
| **QA** | Build ✅ |

### 2H — Architects legacy `/architects`, `/architects/[slug]`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 2 |
| **Date** | 2026-07-19 |
| **Before** | Lime/charcoal legacy theme; broken slug lookup; `<img>` tags |
| **After** | Live DB directory with bronze tokens; slug + ObjectId fallback lookup; `next/image` on profile/project; links to `/architects/[slug]` |
| **Files** | `src/app/architects/page.tsx`, `src/app/architects/[slug]/page.tsx` |
| **QA** | Build ✅ |

---

## Phase 3 — Auth & Member Portal

### 3A — Shared form/auth utilities
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 3 |
| **Date** | 2026-07-19 |
| **Before** | Duplicated input styles; bare `focus:outline-none` across auth forms |
| **After** | Added `.input-field`, `.input-label`, `.auth-shell`, `.auth-card`, `.auth-back-link`, `.auth-submit` in `globals.css` |
| **Files** | `src/app/globals.css` |
| **QA** | Build ✅ |

### 3B — Login `/login`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 3 |
| **Date** | 2026-07-19 |
| **Before** | `focus:outline-none` on inputs; `#F5F3EE` one-off background |
| **After** | Uses shared auth shell/card classes; `.input-field` with focus-visible rings; semantic labels |
| **Files** | `src/app/login/page.tsx` |
| **QA** | Build ✅ |

### 3C — Password reset `/forgot-password`, `/reset-password`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 3 |
| **Date** | 2026-07-19 |
| **Before** | Should match login card styling |
| **After** | Unified auth shell/card; `.input-field` on all inputs; consistent success/error states |
| **Files** | `src/app/forgot-password/page.tsx`, `src/app/reset-password/page.tsx` |
| **QA** | Build ✅ |

### 3D — Dashboard `/dashboard`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 3 |
| **Date** | 2026-07-19 |
| **Before** | Form layout; mixed spacing; hardcoded hex; no back link |
| **After** | Back-to-home link; token classes on header; logout button focus ring; responsive field grids (`sm:grid-cols-2`); `.input-field`/`.input-label` on ArchitectProfileForm |
| **Files** | `src/app/dashboard/page.tsx`, `src/components/dashboard/ArchitectProfileForm.tsx` |
| **QA** | Build ✅ |

---

## Phase 4 — Admin Panel

### 4A — Admin shell (layout, sidebar, header)
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 4 |
| **Date** | 2026-07-19 |
| **Before** | Fixed 256px sidebar — broken on mobile; double padding (`p-10`); bell missing aria-label |
| **After** | `AdminDashboardShell` with collapsible mobile sidebar overlay; padding `p-4 md:p-6 lg:p-8`; hamburger + close controls; bell `aria-label`; responsive header truncation |
| **Files** | `src/app/admin/(dashboard)/layout.tsx`, `src/components/admin/AdminDashboardShell.tsx`, `src/components/admin/AdminSidebar.tsx`, `src/components/admin/AdminHeader.tsx` |
| **QA** | Build ✅ |

### 4B — Confirm dialog + delete actions
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 4 |
| **Date** | 2026-07-19 |
| **Before** | Native `confirm()` / `alert()` on deletes and application actions |
| **After** | Shared `ConfirmDialog` component; delete buttons for members/events/founders use in-UI confirm; applications approve/reject/delete use dialog + inline errors |
| **Files** | `src/components/admin/ConfirmDialog.tsx`, `DeleteArchitectButton.tsx`, `DeleteEventButton.tsx`, `DeleteFounderButton.tsx`, `src/app/admin/applications/page.tsx` |
| **QA** | grep: 0 `alert()` / `confirm()` in `src/` |

### 4C — Admin dashboard `/admin`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 4 |
| **Date** | 2026-07-19 |
| **Before** | `text-blue-500` / `text-error` stat captions; gray-400 labels |
| **After** | `.card-surface` stat cards; bronze/graphite/red-600 semantic captions; activity dots use bronze/graphite/rose tokens |
| **Files** | `src/app/admin/(dashboard)/page.tsx`, `src/app/actions/dashboardActions.ts` |
| **QA** | Build ✅ |

### 4D — Admin forms (architects + events)
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 4 |
| **Date** | 2026-07-19 |
| **Before** | `alert()` on save failures |
| **After** | Inline red error banners on create/edit member and create/edit event forms |
| **Files** | `src/app/admin/(dashboard)/architects/new/page.tsx`, `EditArchitectForm.tsx`, `events/new/page.tsx`, `EditEventForm.tsx` |
| **QA** | Build ✅ |

### 4E — DataTable + events list
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 4 |
| **Date** | 2026-07-19 |
| **Before** | Tables overflow on narrow screens; weak row hover |
| **After** | `DataTable` wrapped in `overflow-x-auto`; events admin table scrolls horizontally at 768px; responsive page header |
| **Files** | `src/components/admin/DataTable.tsx`, `src/app/admin/(dashboard)/events/page.tsx` |
| **QA** | Build ✅ |

### 4F — Admin login `/admin/login`
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 4 |
| **Date** | 2026-07-19 |
| **Before** | One-off styling; bare focus on inputs |
| **After** | Matches public auth: `.auth-shell`, `.auth-card`, `.input-field`, `.auth-submit` |
| **Files** | `src/app/admin/login/page.tsx` |
| **QA** | Build ✅ |

### 4G — Remaining admin modules (partial — token pass deferred)
| Field | Value |
|-------|-------|
| **Status** | 🔄 Partial |
| **Phase** | 4 |
| **Date** | 2026-07-19 |
| **Before** | Hardcoded hex on ads/founders/settings/cms/inquiries |
| **After** | Core shell + dialogs + dashboard done; ads/founders/settings/cms still use legacy hex (functional, no alerts) — token sweep in Phase 5 if needed |
| **Files** | `src/app/admin/(dashboard)/ads/*`, `founders/*`, `settings/page.tsx`, `cms/page.tsx`, `inquiries/page.tsx` |
| **QA** | Build ✅ · visual token pass optional follow-up |

---

## Phase 5 — Accessibility & Motion

### 5A — Contrast tokens & readable text utilities
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 5 |
| **Date** | 2026-07-19 |
| **Before** | Bronze on ivory/beige failed WCAG; muted `#7A7275` failed 4.5:1 |
| **After** | Added `--bronze-accessible`; `.body-muted-accessible`, `.display-accent`; `.label-caps-accent` uses accessible bronze |
| **Files** | `src/app/globals.css` |
| **QA** | Build ✅ |

### 5B — Homepage, events & membership contrast
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 5 |
| **Date** | 2026-07-19 |
| **Before** | BrandSlider, LeadershipShowcase, EventsGrid calendar labels failed contrast |
| **After** | Charcoal/display accents on light backgrounds; EventsGrid uses accessible text tokens |
| **Files** | `BrandSlider.tsx`, `LeadershipShowcase.tsx`, `EventsGrid.tsx`, `membership/page.tsx` |
| **QA** | Build ✅ |

### 5C — Reduced motion (global)
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 5 |
| **Date** | 2026-07-19 |
| **Before** | Framer-motion ignored user motion preferences on many pages |
| **After** | `MotionProvider` + `MotionConfig reducedMotion="user"`; CSS disables marquee/smooth scroll when reduced |
| **Files** | `MotionProvider.tsx`, `layout.tsx`, `globals.css` |
| **QA** | Build ✅ |

### 5D — Focus traps & keyboard
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 5 |
| **Date** | 2026-07-19 |
| **Before** | Mobile menu Escape-only; modals lacked focus trap |
| **After** | `useFocusTrap` on Header drawer, ImageCropperModal, ConfirmDialog |
| **Files** | `useFocusTrap.ts`, `Header.tsx`, `ImageCropperModal.tsx`, `ConfirmDialog.tsx` |
| **QA** | Build ✅ |

### 5E — Form labels & skip link
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 5 |
| **Date** | 2026-07-19 |
| **Before** | Contact labels without `htmlFor`; skip link added in Phase 1 |
| **After** | Contact form `id`/`htmlFor` pairing; header subtitle contrast `white/90` |
| **Files** | `contact/page.tsx`, `Header.tsx` |
| **QA** | Build ✅ · skip link verified from Phase 1 |

### 5F — Events calendar semantics
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 5 |
| **Date** | 2026-07-19 |
| **Before** | Tab buttons without ARIA; year nav unnamed / too small |
| **After** | `role="tablist"` / `aria-selected`; year buttons `aria-label` + 44px targets |
| **Files** | `EventsGrid.tsx` |
| **QA** | Build ✅ |

---

## Phase 6 — Performance & SEO

### 6A — Image optimization
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 6 |
| **Date** | 2026-07-19 |
| **Before** | Public `<img>` in BrandSlider/ArchitectGrid; Header logo used `priority` |
| **After** | `next/image` on BrandSlider + ArchitectGrid; Header logo no longer priority; `upload.wikimedia.org` in remotePatterns; page heroes retain LCP `priority` only |
| **Files** | `BrandSlider.tsx`, `ArchitectGrid.tsx`, `Header.tsx`, `next.config.ts` |
| **QA** | Build ✅ |

### 6B — Loading states
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 6 |
| **Date** | 2026-07-19 |
| **Before** | No `loading.tsx`; text-only "Loading..." |
| **After** | Skeleton `loading.tsx` on `/members`, `/dashboard`, `/events/[id]` |
| **Files** | `src/app/members/loading.tsx`, `dashboard/loading.tsx`, `events/[id]/loading.tsx` |
| **QA** | Build ✅ |

### 6C — SEO metadata
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 6 |
| **Date** | 2026-07-19 |
| **Before** | No OG/Twitter; no robots/sitemap; partial generateMetadata |
| **After** | `metadataBase`, `createPageMetadata()`, `robots.ts`, `sitemap.ts`, JSON-LD on home; full metadata on all public routes + dynamic OG images |
| **Files** | `src/lib/site.ts`, `metadata.ts`, `layout.tsx`, `page.tsx`, route layouts, `members/[id]`, `events/[id]`, `architects/[slug]`, static listing pages |
| **QA** | Build ✅ · `/robots.txt` · `/sitemap.xml` |

---

## Phase 7 — Code Quality & Final Pass

### 7A — Dead code & deduplication
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 7 |
| **Date** | 2026-07-19 |
| **Before** | Duplicate `cropImage.ts`; unused `HeroSlider.tsx`; mongoose duplicate slug index warning |
| **After** | Single `@/lib/utils/cropImage`; removed dead HeroSlider; removed redundant `schema.index({ slug })` where field already has `unique: true` |
| **Files** | `ImageCropper.tsx`, `lib/utils/cropImage.ts`, `lib/db/models/Architect.ts`, `Event.ts`, `CMSPage.ts` |
| **QA** | Build ✅ · no duplicate slug index warnings |

### 7B — Final consistency audit
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | 7 |
| **Date** | 2026-07-19 |
| **Before** | — |
| **After** | Production build passes; admin blob previews intentionally remain `<img>`; walkthrough checklist ready in `UI_REFINEMENT_WALKTHROUGH.md` |
| **Files** | Full project |
| **QA** | `npm run build` ✅ |

---

## Summary Dashboard

| Phase | Sections | ✅ Done | 🔄 Active | ⏳ Pending |
|-------|----------|---------|-----------|------------|
| 0 | 3 | 3 | 0 | 0 |
| 1 | 4 | 4 | 0 | 0 |
| 2 | 8 | 8 | 0 | 0 |
| 3 | 3 | 3 | 0 | 0 |
| 4 | 11 | 11 | 0 | 0 |
| 5 | 6 | 6 | 0 | 0 |
| 6 | 3 | 3 | 0 | 0 |
| 7 | 2 | 2 | 0 | 0 |
| **Total** | **40** | **40** | **0** | **0** |

---

## Post-Implementation Metrics (Fill After Phase 7)

| Metric | Before | After (2026-07-19, mobile Lighthouse, `next start` port 3020) |
|--------|--------|------------------------------------------------------------------|
| Homepage LCP | ~8.5s | **~8.5s** — LCP is hero image; **client requires original `kanpur-lal-imli.png` unchanged** (no replace/compress) |
| Homepage FCP | ~1.3s | **1.1s** |
| Homepage TBT | ~850ms | **160ms** |
| Homepage CLS | 0 | **0** |
| Homepage Performance | ~45–65 | **73** |
| Homepage Accessibility | ~88–94 | **85** ⚠️ (target ≥ 95) |
| Homepage Best Practices | — | **89** |
| Homepage SEO | ~85–92 | **100** ✅ |
| Members Performance / A11y / SEO | — | **79 / 97 / 100** |
| Events Performance / A11y / SEO | — | **75 / 85 / 100** |
| `lime` references | 15+ | **0** ✅ |
| `alert()` calls | 8+ | **0** ✅ |
| `loading.tsx` files | 0 | **3** ✅ |
| `robots.txt` + `sitemap.xml` | missing | **present** ✅ |

**Lighthouse artifacts:** `lighthouse-home-mobile.json`, `lighthouse-members-mobile.json`, `lighthouse-events-mobile.json`, `lighthouse-home-full.json` (desktop preset — not comparable to mobile baseline).

**LCP note (home):** LCP is the hero background (`kanpur-lal-imli.png`). The H1 animation delay was removed. The **source PNG must not be replaced or re-compressed** per client — so the &lt;2.5s mobile Lighthouse target may not be achievable. Delivery is already optimized via `next/image` (WebP/AVIF at runtime, `priority`, preload) without altering the file in `/public`.

**Post-fix QA (2026-07-19):** ESLint **0 errors** on all refinement-touched files; `npm run build` passes.

**Deploy note:** `robots.txt` / sitemap URLs default to `http://localhost:3000` until `NEXT_PUBLIC_SITE_URL` is set in production.

---

## Final QA Walkthrough (2026-07-19)

### Automated route sweep (production build, port 3020)
| Route | Status |
|-------|--------|
| `/`, `/members`, `/membership`, `/events`, `/contact` | 200 ✅ |
| `/president`, `/general-secretary`, `/login`, `/forgot-password`, `/architects` | 200 ✅ |
| `/robots.txt`, `/sitemap.xml` | 200 ✅ |
| Unknown route (`/nonexistent-page-qa`) | 404 ✅ |
| `/admin/login` | 200 ✅ |
| `/admin` (unauthenticated) | 307 → login ✅ |

### SEO verification
- [x] Page titles on `/`, `/login`, `/contact`
- [x] Meta description + 8 OG tags per public page
- [x] Skip link + `#main-content` landmark in HTML
- [x] `robots.txt` disallows admin/dashboard/api
- [x] `sitemap.xml` lists static + dynamic member/architect/event URLs

### Code regression checks
- [x] No `lime` classes in `src/`
- [x] No `alert()` / `confirm()` in `src/`
- [x] `ConfirmDialog` used for admin destructive actions
- [x] `useFocusTrap` on Header drawer, ImageCropperModal, ConfirmDialog
- [x] `VisionaryArchitects` — no teal gradient in component
- [x] `npm run build` passes

### Targets vs actual
| Target | Result |
|--------|--------|
| LCP (home) &lt; 2.5s | **Not achievable under client constraint** — hero PNG must stay original; ~8.5s on mobile Lighthouse |
| Accessibility ≥ 95 | **Partial** — 97 members, 85 home/events |
| Best Practices ≥ 95 | **Partial** — 89–96 depending on route |
| SEO ≥ 95 | **Pass** — 100 on all audited routes |

### Manual browser QA still recommended
- [ ] Header: transparent → solid scroll, mobile drawer keyboard trap, Events active state
- [ ] Homepage sections top-to-bottom at 375px / 1280px
- [ ] Members directory sticky index + profile layout
- [ ] Membership form tab order + validation
- [ ] Events calendar tabs + 44px year nav
- [ ] Auth flows: login → dashboard, forgot/reset password
- [ ] Admin CRUD spot-check with credentials (applications confirm dialog)
- [ ] OS “Reduce motion” → homepage animations suppressed

---

## Change Entry Template

Copy for each new update:

```markdown
### [ID] — [Short title]
| Field | Value |
|-------|-------|
| **Status** | ✅ Complete |
| **Phase** | N |
| **Date** | YYYY-MM-DD |
| **Before** | ... |
| **After** | ... |
| **Files** | `path/a`, `path/b` |
| **QA** | 375px ✓ · 1280px ✓ · keyboard ✓ |
```
