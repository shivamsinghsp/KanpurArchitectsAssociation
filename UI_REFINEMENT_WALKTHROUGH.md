# UI/UX Refinement — Walkthrough Plan

**Purpose:** Step-by-step execution and QA checklist for the refinement pass.  
**Use with:** `UI_REFINEMENT_PHASES.md` (what to do) + `UI_REFINEMENT_CHANGELOG.md` (what was done).

---

## How to Use This Document

1. Complete one **phase** at a time (do not skip Phase 0).
2. After each phase, run the **Phase Gate Checklist** below.
3. Log every change in `UI_REFINEMENT_CHANGELOG.md` before moving on.
4. Run the **Breakpoint Matrix** on affected routes.
5. End with the **Final Production Walkthrough** (Phase 7).

---

## Pre-Flight (Before Phase 0)

| Step | Action | Command / Location |
|------|--------|-------------------|
| 1 | Confirm clean git state | `git status` |
| 2 | Baseline production build | `npm run build` |
| 3 | Baseline Lighthouse (homepage) | Save scores to changelog |
| 4 | Start dev server for visual QA | `npm run dev` |
| 5 | Open changelog | `UI_REFINEMENT_CHANGELOG.md` — set status to *In Progress* |

**Baseline metrics to record:**
- Build: pass/fail
- Lighthouse: Performance, Accessibility, Best Practices, SEO
- LCP, FCP, CLS from homepage

---

## Phase Gate Checklist (Run After Every Phase)

```text
[ ] npm run build — 0 errors
[ ] npm run lint — no new errors in touched files
[ ] Visual spot-check: homepage, one inner page, one admin page
[ ] Mobile width 375px — no horizontal scroll on changed pages
[ ] Keyboard tab through changed interactive elements — visible focus
[ ] Changelog updated for all touched sections
[ ] No new routes, nav items, or API endpoints added
```

---

## Phase-by-Phase Walkthrough

### Phase 0 — Token Foundation

**Walkthrough order:**
1. Open `src/app/globals.css` — list every custom property
2. Grep codebase for hardcoded hex: `#B78B5A`, `#E5B869`, `#A89292`, `#F5F3EE`, `lime`
3. Add missing semantic tokens; map legacy gold → bronze
4. Add utility classes for repeated patterns (section padding, label caps)
5. Build verify

**Verify:**
- `/architects` no longer shows unstyled/missing lime colors
- Admin dashboard stat captions render with bronze instead of lime

**Log in changelog:** Section `0 — Design Tokens & globals.css`

---

### Phase 1 — Global Shell

**Walkthrough order:**

#### Header
1. Load `/` — transparent nav at top, solid on scroll
2. Load `/membership` — light hero, dark text nav at top
3. Scroll down on `/` — nav hide/show behavior acceptable
4. Resize to 375px — open/close mobile menu
5. Tab to hamburger → Enter → Tab through links → Escape closes
6. Visit `/events/[id]` — Events nav item should appear active (after fix)

#### Footer
1. Load `/` — footer contact info (not "Loading..." after hydration)
2. Inspect social icons — no empty `href="#"` without `aria-disabled`
3. Check 320px — footer grid stacks without overflow

#### Error pages
1. Visit `/nonexistent` — 404 styling
2. Trigger error boundary if possible — error.tsx styling
3. Compare button styles across 404 / error / global-error

**Log in changelog:** Sections `1A Header`, `1B Footer`, `1C Layout`, `1D Error Pages`

---

### Phase 2 — Public Pages

**Recommended page order (dependencies first):**

```
Home (/) 
  → Members (/members) 
  → Member profile (/members/[id]) 
  → Membership (/membership) 
  → Events (/events) 
  → Event detail (/events/[id]) 
  → Contact (/contact) 
  → President (/president) 
  → General Secretary (/general-secretary) 
  → Architects (/architects) [styling fix only]
```

#### Homepage section walkthrough (top to bottom)
| # | Section | Check |
|---|---------|-------|
| 1 | Hero | LCP image loads; text readable; no layout shift |
| 2 | FounderShowcase | Section height reasonable on mobile; no excess scroll |
| 3 | LeadershipShowcase | Cards equal height; hover consistent |
| 4 | AdBanner | Carousel transitions smooth; can focus controls |
| 5 | WelcomeSection | Image crossfade; reduced motion static |
| 6 | VisionaryArchitects | **No teal gradient** — matches bronze/charcoal |
| 7 | CTASection | CTA button matches other pages |
| 8 | EventsCalendar | Calendar usable on 375px |

#### Members directory walkthrough
1. Hero height — no 107vh extra gap
2. Scroll to letter sections — sticky index works on desktop
3. Click member card — profile loads
4. Profile page — sidebar + content grid on mobile stacks cleanly

#### Membership walkthrough
1. Hero + image column on iPad (820px)
2. Scroll to `#registration-form`
3. Tab through form fields — focus visible
4. Submit error state — inline red box (don't actually submit if avoidable)

#### Events walkthrough
1. Hero readable on mobile extra overlay
2. Tab switching: Upcoming / Past / Calendar
3. Calendar prev/next month buttons — 44px touch target
4. Event detail — gallery and metadata alignment

#### Contact walkthrough
1. Reduced motion: headline static
2. Form success state — reset works
3. Contact cards — links open correctly

**Log in changelog:** One subsection per page (2A–2G)

---

### Phase 3 — Auth & Portal

**Walkthrough order:**
1. `/login` — submit empty → validation; error styling
2. `/forgot-password` — visual match with login
3. `/reset-password?token=...` — layout (may need valid token for full test)
4. `/dashboard` (authenticated) — form sections, image upload, logout button
5. Mobile 375px — dashboard form single column

**Log in changelog:** Sections `3A Login`, `3B Password Reset`, `3C Dashboard`

---

### Phase 4 — Admin Panel

**Pre-requisite:** Admin credentials available.

**Walkthrough order:**

#### Shell (all admin pages)
1. Login at `/admin/login`
2. Resize to 768px — sidebar collapses or scrolls (no broken layout)
3. Resize to 1280px — full sidebar visible
4. Header bell — has accessible name

#### Module walkthrough
| Route | Actions to verify (existing only) |
|-------|-----------------------------------|
| `/admin` | Stats cards readable; no lime text |
| `/admin/architects` | Table scroll; edit link works |
| `/admin/architects/new` | Form sections aligned; submit error inline |
| `/admin/events` | Table + status badges |
| `/admin/events/new` | Date/image fields |
| `/admin/founders` | List + edit |
| `/admin/ads` | List + preview |
| `/admin/applications` | Approve/reject confirm uses dialog not browser confirm |
| `/admin/inquiries` | Unread styling |
| `/admin/settings` | Save feedback inline |
| `/admin/cms` | Visual polish only — no save to DB expected |

**Log in changelog:** Section `4 — Admin` with sub-routes

---

### Phase 5 — Accessibility & Motion

**Automated:**
```bash
npx lighthouse http://localhost:3000 --only-categories=accessibility
npx lighthouse http://localhost:3000/members --only-categories=accessibility
npx lighthouse http://localhost:3000/membership --only-categories=accessibility
```

**Manual:**
1. Enable "Reduce motion" in OS → reload homepage — animations suppressed
2. Tab from page load — skip link appears and works (after added)
3. Screen reader spot-check: header nav, form labels (optional)
4. Contrast checker on bronze labels at 11px

**Log in changelog:** Section `5 — Accessibility & Motion`

---

### Phase 6 — Performance & SEO

**Performance walkthrough:**
1. Run Lighthouse performance on `/`, `/members`, `/events`
2. Network tab — hero image format (webp/avif)
3. Verify `loading.tsx` appears briefly on dynamic routes

**SEO walkthrough:**
1. View source — `metadataBase`, OG tags on member profile
2. Visit `/robots.txt` and `/sitemap.xml` (after added)
3. Check titles on all major routes (tab bar)

**Log in changelog:** Section `6 — Performance & SEO`

---

### Phase 7 — Final Production Walkthrough

**Full route sweep (39 routes — spot-check representative):**

#### Public (14)
- [ ] `/`
- [ ] `/members`
- [ ] `/members/[id]` (pick one)
- [ ] `/membership`
- [ ] `/membership/register` (redirect)
- [ ] `/events`
- [ ] `/events/[id]` (pick one)
- [ ] `/contact`
- [ ] `/president`
- [ ] `/general-secretary`
- [ ] `/login`
- [ ] `/forgot-password`
- [ ] `/dashboard` (auth)
- [ ] `/architects`

#### Admin (12 + login)
- [ ] `/admin/login`
- [ ] `/admin`
- [ ] `/admin/architects`, `/new`, `/[id]/edit`
- [ ] `/admin/events`, `/new`, `/[id]/edit`
- [ ] `/admin/founders`, `/new`, `/[id]/edit`
- [ ] `/admin/ads`, `/new`, `/[id]/edit`
- [ ] `/admin/applications`
- [ ] `/admin/inquiries`
- [ ] `/admin/settings`
- [ ] `/admin/cms`

#### Error
- [ ] 404 page
- [ ] Error boundary page

---

## Breakpoint Matrix (Run on Changed Pages)

Test each modified page at these widths:

| Width | Device class | Focus |
|-------|--------------|-------|
| 320 | Small phone | Overflow, text truncation |
| 375 | iPhone | Nav drawer, form fields |
| 390 | iPhone 14 | Same as 375 |
| 768 | Tablet portrait | Admin sidebar, grid collapse |
| 820 | iPad | Membership hero split |
| 1024 | Tablet landscape / small laptop | Nav desktop breakpoint |
| 1280 | Laptop | Max-width containers |
| 1440 | Desktop | Section spacing |
| 1920 | Large desktop | No excessive empty space |

**Pass criteria:** No horizontal scroll (except intentional table scroll in admin).

---

## Regression Checklist (Final)

### Visual consistency
- [ ] All pages use bronze accent (no lime, no teal gradient)
- [ ] Button styles match within context (public pill vs admin rounded)
- [ ] Section headings use same label + H2 pattern
- [ ] Card radius consistent (24px public, xl admin)

### Functional preservation
- [ ] Login → dashboard flow works
- [ ] Admin login → CRUD still works
- [ ] Membership form submits
- [ ] Contact form submits
- [ ] Member profiles load from directory
- [ ] Events list and detail load

### Performance targets (local production build)
| Metric | Target |
|--------|--------|
| LCP (home) | < 2.5s |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | ≥ 95 |

---

## Changelog Discipline

After **every** file edit batch, update `UI_REFINEMENT_CHANGELOG.md`:

```markdown
### [Section Name] — Phase N
**Status:** ✅ Complete | 🔄 In Progress | ⏳ Pending  
**Files:** `path/to/file.tsx`  
**Changes:**
- Bullet describing what changed and why
**Before:** Brief description of issue  
**After:** Brief description of fix  
**QA:** Breakpoints tested, Lighthouse delta if applicable
```

---

## Rollback Strategy

- One phase ≈ one logical commit (when user requests commits)
- If regression found: revert phase batch, fix, re-run phase gate
- Never revert token changes without reverting dependent page changes

---

## Estimated Timeline

| Phase | Sessions | Cumulative |
|-------|----------|------------|
| 0 | 0.5–1 | 1 |
| 1 | 1–2 | 3 |
| 2 | 3–4 | 7 |
| 3 | 1 | 8 |
| 4 | 2–3 | 11 |
| 5 | 1–2 | 13 |
| 6 | 1–2 | 15 |
| 7 | 1 | 16 |

*Sessions ≈ focused implementation blocks, not calendar days.*
