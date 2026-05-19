# KANPUR ARCHITECTS — Enterprise Architecture & Implementation Plan

**Version:** 1.0  
**Date:** May 18, 2026  
**Classification:** Technical Architecture Document  
**Prepared for:** Kanpur Architects Platform

---

## Table of Contents

1. [Project Architecture](#step-1--project-architecture)
2. [Frontend Architecture](#step-2--frontend-architecture)
3. [Backend Architecture](#step-3--backend-architecture)
4. [Database Design](#step-4--database-design)
5. [Admin Panel Architecture](#step-5--admin-panel-architecture)
6. [API Design](#step-6--api-design)
7. [Event System Design](#step-7--event-system-design)
8. [Ads/Banner System Design](#step-8--adsbanner-system-design)
9. [UI/UX System Design](#step-9--uiux-system-design)
10. [Sprint Planning](#step-10--sprint-planning)
11. [DevOps & Deployment](#step-11--devops--deployment)
12. [Security Architecture](#step-12--security-architecture)
13. [Production Readiness](#step-13--production-readiness)
14. [Code Quality](#step-14--code-quality)

---

# STEP 1 — PROJECT ARCHITECTURE

## 1.1 High-Level Architecture

The platform follows a **Next.js Monolithic Architecture** where the frontend and backend coexist inside a single Next.js application. This decision is intentional and justified.

**Why monolithic over microservices?**

- The platform has a single team (likely 1–3 developers). Microservices introduce deployment complexity, inter-service communication overhead, and operational burden that only pays off at scale with multiple teams.
- Next.js Route Handlers and Server Actions give us a clean separation of concerns without the network overhead of separate services.
- MongoDB as the single data store means there's no need for data federation patterns.
- When (and if) traffic warrants, individual API routes can be extracted into standalone services without rewriting the frontend.

**Architecture layers (top to bottom):**

```
┌─────────────────────────────────────────────────────┐
│  CLIENT LAYER (Browser)                             │
│  Next.js App Router — SSR/ISR/CSR hybrid            │
│  React Server Components + Client Components        │
└────────────────────┬────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────┐
│  NEXT.JS EDGE/NODE RUNTIME                          │
│  Middleware (auth, rate-limit, redirects)            │
└────────────────────┬────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────┐
│  API LAYER (Route Handlers + Server Actions)        │
│  Validation (Zod) → Controller → Service → DB       │
└────────────────────┬────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────┐
│  DATA LAYER                                         │
│  Mongoose ODM → MongoDB Atlas                       │
│  File Storage → Cloudinary / S3-compatible          │
│  Cache → In-memory LRU (upgradeable to Redis)       │
└─────────────────────────────────────────────────────┘
```

## 1.2 Frontend Architecture Summary

Next.js App Router with React Server Components as default. Client components only where interactivity is required (forms, modals, maps, filters). ShadCN UI for consistent component primitives. Tailwind CSS for all styling. TanStack Query for server-state management on client components.

**Why App Router over Pages Router?** App Router supports React Server Components (zero client JS for static content), nested layouts, parallel routes, and intercepting routes. The Pages Router is in maintenance mode.

## 1.3 Backend Architecture Summary

All backend logic lives inside `src/app/api/` as Route Handlers and inside Server Actions for form mutations. The internal structure follows a service-layer pattern: Route Handler → validate input (Zod) → call service function → service interacts with Mongoose models → return response.

**Why not a separate Express/Fastify server?** Adding a separate server doubles deployment units, requires CORS configuration, and eliminates the colocation benefit of Server Actions calling database code directly during SSR without a network hop.

## 1.4 CMS Architecture Summary

Custom admin-managed CMS — not a headless CMS like Strapi or Sanity. Reason: the content model is highly specific (architect profiles, events, ads with placement logic). A generic headless CMS would require extensive customization and add a separate deployment. Instead, we build CMS models directly in MongoDB and expose them through admin APIs.

**CMS content types:** Homepage sections (hero, featured architects, stats, sponsors), events page, membership page, contact info, SEO metadata per page, media gallery.

Each CMS document has a `slug` field (e.g., `homepage-hero`, `membership-intro`) and a flexible `content` field using a defined schema per section type.

## 1.5 Authentication Architecture Summary

Phone OTP-based authentication. No passwords stored. Flow: user enters phone → server generates 6-digit OTP → sends via SMS provider (MSG91/Twilio) → user submits OTP → server verifies → issues JWT (stored in httpOnly cookie). Admin uses a separate login with email+password+TOTP for added security.

**Why JWT in httpOnly cookies over localStorage?** HttpOnly cookies are immune to XSS. Cookies are automatically sent with requests, eliminating the need for client-side token management.

## 1.6 Event System Architecture Summary

Events are MongoDB documents with status derived from dates (upcoming/ongoing/past). Admin creates events with date ranges, descriptions, banners. Public users see filtered listings. Calendar view is client-rendered using a lightweight calendar library. No real-time WebSocket needed initially — polling with ISR cache invalidation is sufficient for event updates that change daily, not per-second.

## 1.7 Ad/Banner Architecture Summary

Ads are documents with placement targets (enum: `homepage-hero`, `sidebar`, `footer`, `events-page`, etc.), scheduling (startDate/endDate), active/inactive toggle, and redirect URLs. The frontend queries ads by placement slug. Click tracking is done via a lightweight redirect API route that increments a counter before redirecting.

## 1.8 Search Architecture Summary

Architect search uses MongoDB text indexes and regex for name/location/specialization. For geo-based filtering, MongoDB's `$near` with 2dsphere indexes on architect office coordinates. No Elasticsearch needed at this scale (sub-1000 architects). If scale demands it later, the service layer abstracts the data source, making a swap to Elasticsearch non-breaking.

---

# STEP 2 — FRONTEND ARCHITECTURE

## 2.1 Folder Structure

```
src/
├── app/                              # Next.js App Router
│   ├── (public)/                     # Public route group (no auth)
│   │   ├── layout.tsx                # Public layout (header + footer)
│   │   ├── page.tsx                  # Homepage
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── architects/
│   │   │   ├── page.tsx              # Architect listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx          # Architect detail
│   │   └── about/
│   │       └── page.tsx
│   │
│   ├── (protected)/                  # Auth-required route group
│   │   ├── layout.tsx                # Protected layout (checks session)
│   │   ├── events/
│   │   │   ├── page.tsx              # Events listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx          # Event detail
│   │   └── membership/
│   │       └── page.tsx
│   │
│   ├── (auth)/                       # Auth pages route group
│   │   ├── layout.tsx                # Minimal centered layout
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── verify-otp/
│   │       └── page.tsx
│   │
│   ├── (architect)/                  # Architect dashboard route group
│   │   ├── layout.tsx                # Architect sidebar layout
│   │   └── dashboard/
│   │       ├── page.tsx              # Overview
│   │       ├── profile/
│   │       │   └── page.tsx          # View own profile (read-only)
│   │       ├── events/
│   │       │   └── page.tsx
│   │       └── membership/
│   │           └── page.tsx
│   │
│   ├── (admin)/                      # Admin panel route group
│   │   ├── layout.tsx                # Admin sidebar layout
│   │   └── admin/
│   │       ├── page.tsx              # Admin dashboard/analytics
│   │       ├── architects/
│   │       │   ├── page.tsx          # List architects
│   │       │   ├── new/
│   │       │   │   └── page.tsx      # Add architect
│   │       │   └── [id]/
│   │       │       └── edit/
│   │       │           └── page.tsx  # Edit architect
│   │       ├── events/
│   │       │   ├── page.tsx
│   │       │   ├── new/
│   │       │   │   └── page.tsx
│   │       │   └── [id]/
│   │       │       └── edit/
│   │       │           └── page.tsx
│   │       ├── banners/
│   │       │   ├── page.tsx
│   │       │   └── [id]/
│   │       │       └── edit/
│   │       │           └── page.tsx
│   │       ├── ads/
│   │       │   ├── page.tsx
│   │       │   └── [id]/
│   │       │       └── edit/
│   │       │           └── page.tsx
│   │       ├── cms/
│   │       │   ├── page.tsx          # CMS sections list
│   │       │   └── [slug]/
│   │       │       └── edit/
│   │       │           └── page.tsx
│   │       ├── media/
│   │       │   └── page.tsx          # Media library
│   │       ├── inquiries/
│   │       │   └── page.tsx          # Contact form submissions
│   │       ├── users/
│   │       │   └── page.tsx          # Public user management
│   │       ├── seo/
│   │       │   └── page.tsx          # SEO settings per page
│   │       └── settings/
│   │           └── page.tsx          # General settings
│   │
│   ├── api/                          # Route Handlers (REST API)
│   │   ├── auth/
│   │   │   ├── send-otp/route.ts
│   │   │   ├── verify-otp/route.ts
│   │   │   ├── admin-login/route.ts
│   │   │   ├── logout/route.ts
│   │   │   └── me/route.ts
│   │   ├── architects/
│   │   │   ├── route.ts              # GET list, POST create
│   │   │   ├── [id]/route.ts         # GET one, PATCH update, DELETE
│   │   │   └── search/route.ts
│   │   ├── events/
│   │   │   ├── route.ts
│   │   │   ├── [id]/route.ts
│   │   │   └── upcoming/route.ts
│   │   ├── banners/
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   ├── ads/
│   │   │   ├── route.ts
│   │   │   ├── [id]/route.ts
│   │   │   ├── by-placement/route.ts
│   │   │   └── click/[id]/route.ts   # Click tracking redirect
│   │   ├── cms/
│   │   │   ├── route.ts
│   │   │   └── [slug]/route.ts
│   │   ├── media/
│   │   │   ├── upload/route.ts
│   │   │   └── route.ts
│   │   ├── inquiries/
│   │   │   └── route.ts
│   │   ├── seo/
│   │   │   └── [slug]/route.ts
│   │   └── health/route.ts
│   │
│   ├── layout.tsx                    # Root layout (providers, fonts)
│   ├── not-found.tsx
│   ├── error.tsx
│   ├── loading.tsx
│   └── globals.css
│
├── components/
│   ├── ui/                           # ShadCN primitives (auto-generated)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── dialog.tsx
│   │   ├── card.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── table.tsx
│   │   ├── badge.tsx
│   │   ├── skeleton.tsx
│   │   ├── toast.tsx
│   │   └── ... (other ShadCN components)
│   │
│   ├── common/                       # Shared composites
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Logo.tsx
│   │   ├── MobileNav.tsx
│   │   ├── Breadcrumbs.tsx
│   │   ├── Pagination.tsx
│   │   ├── SearchBar.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ConfirmDialog.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── SEOHead.tsx
│   │
│   ├── sections/                     # Homepage / CMS sections
│   │   ├── HeroSection.tsx
│   │   ├── FeaturedArchitects.tsx
│   │   ├── StatsSection.tsx
│   │   ├── SponsorsBar.tsx
│   │   ├── UpcomingEventsPreview.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── CTASection.tsx
│   │
│   ├── architects/                   # Architect-specific components
│   │   ├── ArchitectCard.tsx
│   │   ├── ArchitectGrid.tsx
│   │   ├── ArchitectFilters.tsx
│   │   ├── ArchitectProfile.tsx
│   │   └── ArchitectMap.tsx
│   │
│   ├── events/                       # Event-specific components
│   │   ├── EventCard.tsx
│   │   ├── EventGrid.tsx
│   │   ├── EventCalendar.tsx
│   │   ├── EventFilters.tsx
│   │   └── EventDetail.tsx
│   │
│   ├── ads/                          # Ad rendering components
│   │   ├── AdBanner.tsx
│   │   ├── SidebarAd.tsx
│   │   └── AdPlacement.tsx           # Dynamic ad fetcher by slot
│   │
│   ├── forms/                        # Form components
│   │   ├── LoginForm.tsx
│   │   ├── OTPForm.tsx
│   │   ├── ContactForm.tsx
│   │   ├── ArchitectForm.tsx         # Admin: add/edit architect
│   │   ├── EventForm.tsx
│   │   ├── BannerForm.tsx
│   │   ├── AdForm.tsx
│   │   └── CMSForm.tsx
│   │
│   ├── admin/                        # Admin-specific components
│   │   ├── AdminSidebar.tsx
│   │   ├── AdminHeader.tsx
│   │   ├── DashboardStats.tsx
│   │   ├── DataTable.tsx             # Generic data table
│   │   └── MediaPicker.tsx
│   │
│   └── layouts/                      # Layout wrappers
│       ├── PublicLayout.tsx
│       ├── ProtectedLayout.tsx
│       ├── AdminLayout.tsx
│       └── ArchitectLayout.tsx
│
├── lib/                              # Core utilities & backend
│   ├── db/
│   │   ├── connect.ts                # MongoDB connection singleton
│   │   └── models/                   # Mongoose models
│   │       ├── Admin.ts
│   │       ├── User.ts
│   │       ├── Architect.ts
│   │       ├── Event.ts
│   │       ├── Banner.ts
│   │       ├── Ad.ts
│   │       ├── CMSPage.ts
│   │       ├── SEOMetadata.ts
│   │       ├── Media.ts
│   │       ├── Inquiry.ts
│   │       ├── OTPSession.ts
│   │       ├── Notification.ts
│   │       └── index.ts
│   │
│   ├── services/                     # Business logic layer
│   │   ├── auth.service.ts
│   │   ├── architect.service.ts
│   │   ├── event.service.ts
│   │   ├── banner.service.ts
│   │   ├── ad.service.ts
│   │   ├── cms.service.ts
│   │   ├── media.service.ts
│   │   ├── inquiry.service.ts
│   │   ├── seo.service.ts
│   │   └── notification.service.ts
│   │
│   ├── validations/                  # Zod schemas
│   │   ├── auth.schema.ts
│   │   ├── architect.schema.ts
│   │   ├── event.schema.ts
│   │   ├── banner.schema.ts
│   │   ├── ad.schema.ts
│   │   ├── cms.schema.ts
│   │   └── inquiry.schema.ts
│   │
│   ├── middleware/                    # API middleware
│   │   ├── withAuth.ts               # JWT verification
│   │   ├── withAdmin.ts              # Admin-only check
│   │   ├── withArchitect.ts          # Architect-only check
│   │   ├── withRateLimit.ts          # Rate limiting
│   │   └── withValidation.ts         # Zod validation wrapper
│   │
│   ├── utils/
│   │   ├── api-response.ts           # Standardized API responses
│   │   ├── jwt.ts                    # JWT sign/verify helpers
│   │   ├── otp.ts                    # OTP generation/verification
│   │   ├── sms.ts                    # SMS provider integration
│   │   ├── upload.ts                 # File upload to Cloudinary
│   │   ├── slug.ts                   # Slug generation
│   │   ├── logger.ts                 # Logging utility
│   │   ├── cache.ts                  # In-memory LRU cache
│   │   └── constants.ts              # App-wide constants
│   │
│   └── config/
│       ├── env.ts                    # Environment variable validation
│       ├── routes.ts                 # Route constants
│       └── permissions.ts            # RBAC permissions map
│
├── hooks/                            # Custom React hooks
│   ├── useAuth.ts
│   ├── useDebounce.ts
│   ├── useMediaQuery.ts
│   ├── useIntersectionObserver.ts
│   └── usePagination.ts
│
├── providers/                        # React context providers
│   ├── AuthProvider.tsx
│   ├── QueryProvider.tsx
│   └── ToastProvider.tsx
│
├── types/                            # TypeScript types
│   ├── api.ts                        # API response/request types
│   ├── architect.ts
│   ├── event.ts
│   ├── ad.ts
│   ├── cms.ts
│   ├── auth.ts
│   └── common.ts
│
├── styles/
│   └── globals.css                   # Tailwind imports + custom CSS vars
│
└── public/
    ├── fonts/
    ├── images/
    │   ├── logo.svg
    │   └── og-image.jpg
    └── favicon.ico
```

## 2.2 Component Architecture — Atomic Design

**Atoms** → ShadCN UI primitives (`/components/ui/`) — Button, Input, Badge, Skeleton.  
**Molecules** → Composite units (`/components/common/`) — SearchBar (Input + Button), Pagination, Breadcrumbs.  
**Organisms** → Feature blocks (`/components/sections/`, `/components/architects/`, etc.) — ArchitectCard, EventGrid, HeroSection.  
**Templates** → Layouts (`/components/layouts/`) — PublicLayout, AdminLayout.  
**Pages** → Route pages (`/app/**/page.tsx`) — compose organisms into full pages.

**Why this over a flat components folder?** As the project grows past 50 components, a flat structure becomes unnavigable. Domain-grouped folders let developers find related components instantly.

## 2.3 Server/Client Component Strategy

**Default: Server Components.** Every page.tsx and layout.tsx is a Server Component unless it needs interactivity.

**Client Components (marked with `"use client"`):**
- Forms (LoginForm, ArchitectForm, etc.) — need `useState`, `onChange`, form libraries
- Interactive filters (ArchitectFilters, EventFilters) — need state + URL params
- Map components — need browser APIs
- Calendar widget — needs interactivity
- Modals / Dialogs — need state
- Toast notifications — need client context
- Mobile navigation — needs toggle state
- Ad click tracking — needs click handler
- TanStack Query wrappers — need client hooks

**Server Components:**
- All page shells (data fetching at the top)
- ArchitectCard, EventCard (receive data as props, no interactivity)
- Header/Footer (static nav links)
- SEO metadata generation
- CMS section rendering

## 2.4 SSR/ISR/SSG Strategy

| Page | Strategy | Rationale |
|------|----------|-----------|
| Homepage | ISR (revalidate: 300) | Content changes via CMS, 5-min cache is acceptable |
| Architect listing | ISR (revalidate: 600) | Architects don't change frequently |
| Architect detail `[slug]` | ISR (revalidate: 600) + on-demand revalidation | Admin edits trigger `revalidatePath` |
| Events listing | ISR (revalidate: 300) | Events change moderately |
| Event detail `[slug]` | ISR (revalidate: 300) | Same reasoning |
| Contact page | SSG (static) | Rarely changes |
| About page | SSG (static) | Rarely changes |
| Admin pages | SSR (dynamic) | Always needs fresh data |
| Architect dashboard | SSR (dynamic) | Always needs fresh data |
| Login/OTP pages | SSR (dynamic) | Session-dependent |

**On-demand revalidation:** When admin updates an architect profile, the API route calls `revalidatePath('/architects')` and `revalidatePath('/architects/[slug]')` to bust ISR cache immediately.

## 2.5 SEO Architecture

- `generateMetadata()` async function in every public page.tsx pulls SEO data from MongoDB's `SEOMetadata` collection.
- Structured data (JSON-LD) for architects (Person schema), events (Event schema), organization.
- Dynamic sitemap via `app/sitemap.ts` using Next.js's built-in sitemap generation.
- `robots.ts` for robots.txt generation.
- Open Graph and Twitter Card meta tags on all public pages.
- Canonical URLs on every page.
- Alt text on all images (enforced via TypeScript — custom `OptimizedImage` component requires `alt` prop).

## 2.6 Image Optimization Strategy

- Use Next.js `<Image>` component everywhere (automatic WebP/AVIF, lazy loading, srcset).
- Architect photos and event banners stored on Cloudinary. Cloudinary URLs support on-the-fly transformations (resize, crop, format).
- Placeholder blurDataURL generated at upload time (10x10 blurred thumbnail stored in DB).
- Max upload sizes: profile photos 2MB, banners 5MB, gallery images 5MB.

## 2.7 State Management

**No global state library (Redux, Zustand) needed.** Rationale:

- Server Components handle most data fetching — no need to cache server data in a global store.
- TanStack Query handles server-state caching, deduplication, and background refetching for client components.
- React Context for auth state (`AuthProvider`) — lightweight, sufficient for user session.
- URL search params for filter/search state — shareable, bookmarkable, SSR-friendly.

**If global client state becomes necessary later**, Zustand is the recommended addition (tiny bundle, simple API).

## 2.8 API Layer (Client-Side)

```typescript
// src/lib/api-client.ts
const API_BASE = '/api';

async function apiClient<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const error = await res.json();
    throw new ApiError(error.message, res.status);
  }
  return res.json();
}
```

TanStack Query hooks wrap this:

```typescript
// src/hooks/api/useArchitects.ts
export function useArchitects(filters: ArchitectFilters) {
  return useQuery({
    queryKey: ['architects', filters],
    queryFn: () => apiClient<PaginatedResponse<Architect>>(
      `/architects?${new URLSearchParams(filters)}`
    ),
  });
}
```

## 2.9 Responsive Strategy

- **Mobile-first** Tailwind classes. Base styles are mobile, `md:` for tablet, `lg:` for desktop.
- Breakpoints: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`.
- Admin panel: collapsible sidebar on mobile (hamburger toggle), persistent on desktop.
- Architect grid: 1 column mobile → 2 columns tablet → 3 columns desktop.
- Touch targets minimum 44x44px on all interactive elements.

## 2.10 Accessibility Strategy

- Semantic HTML: `<main>`, `<nav>`, `<article>`, `<section>`, `<aside>`.
- ARIA labels on all interactive components (ShadCN provides these by default).
- Keyboard navigation for all modals, dropdowns, menus.
- Focus management on route changes.
- Color contrast ratio minimum 4.5:1 (WCAG AA).
- Skip-to-content link on every page.

---

# STEP 3 — BACKEND ARCHITECTURE

## 3.1 Layered Architecture

```
Request → Next.js Middleware (auth check, rate limit)
  → Route Handler (thin controller)
    → Zod Validation (input sanitization)
      → Service Layer (business logic)
        → Mongoose Model (data access)
          → MongoDB
```

**Why this layering?**

- **Route Handlers** stay thin — they parse the request, call a service, and return a response. This makes them testable and replaceable.
- **Service Layer** contains all business logic. If you ever move to a separate backend, services port directly.
- **Validation Layer** (Zod) catches bad input before it touches business logic. Zod schemas are shared between frontend forms and backend validation — single source of truth.
- **Models** are pure data-access. No business logic in models — this prevents the "fat model" anti-pattern where business rules hide in query hooks.

## 3.2 Route Handler Pattern

```typescript
// src/app/api/architects/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/middleware/withAuth';
import { withAdmin } from '@/lib/middleware/withAdmin';
import { withValidation } from '@/lib/middleware/withValidation';
import { createArchitectSchema } from '@/lib/validations/architect.schema';
import * as architectService from '@/lib/services/architect.service';
import { apiSuccess, apiError } from '@/lib/utils/api-response';

// GET /api/architects — Public, paginated listing
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const location = searchParams.get('location') || undefined;
    const search = searchParams.get('q') || undefined;

    const result = await architectService.getArchitects({
      page, limit, location, search
    });
    return apiSuccess(result);
  } catch (error) {
    return apiError(error);
  }
}

// POST /api/architects — Admin only
export const POST = withAdmin(
  withValidation(createArchitectSchema, async (req, validatedData) => {
    const architect = await architectService.createArchitect(validatedData);
    return apiSuccess(architect, 201);
  })
);
```

## 3.3 Service Layer Pattern

```typescript
// src/lib/services/architect.service.ts
import { connectDB } from '@/lib/db/connect';
import { Architect } from '@/lib/db/models/Architect';
import { generateSlug } from '@/lib/utils/slug';
import { AppError } from '@/lib/utils/api-response';

export async function createArchitect(data: CreateArchitectInput) {
  await connectDB();
  
  const slug = await generateSlug(data.name, Architect);
  
  const architect = await Architect.create({
    ...data,
    slug,
    isActive: true,
  });
  
  // Trigger ISR revalidation
  revalidatePath('/architects');
  
  return architect;
}

export async function getArchitects(filters: ArchitectFilters) {
  await connectDB();
  
  const query: any = { isActive: true, isDeleted: false };
  
  if (filters.search) {
    query.$text = { $search: filters.search };
  }
  if (filters.location) {
    query['office.city'] = new RegExp(filters.location, 'i');
  }
  
  const [architects, total] = await Promise.all([
    Architect.find(query)
      .sort({ isFeatured: -1, createdAt: -1 })
      .skip((filters.page - 1) * filters.limit)
      .limit(filters.limit)
      .lean(),
    Architect.countDocuments(query),
  ]);
  
  return {
    data: architects,
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages: Math.ceil(total / filters.limit),
    },
  };
}
```

## 3.4 Middleware Architecture

**Next.js Edge Middleware** (`middleware.ts` at project root):

```typescript
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { verifyJWT } from '@/lib/utils/jwt';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Admin routes — require admin JWT
  if (pathname.startsWith('/admin')) {
    const token = req.cookies.get('admin-token')?.value;
    if (!token) return NextResponse.redirect(new URL('/login', req.url));
    const payload = await verifyJWT(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  // Protected routes — require user JWT
  if (pathname.startsWith('/events') || pathname.startsWith('/membership')) {
    const token = req.cookies.get('user-token')?.value;
    if (!token) return NextResponse.redirect(new URL('/login', req.url));
  }

  // Architect dashboard — require architect JWT
  if (pathname.startsWith('/dashboard')) {
    const token = req.cookies.get('user-token')?.value;
    if (!token) return NextResponse.redirect(new URL('/login', req.url));
    const payload = await verifyJWT(token);
    if (!payload || payload.role !== 'architect') {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/events/:path*', '/membership/:path*', '/dashboard/:path*'],
};
```

**API-level middleware** (higher-order functions):

```typescript
// src/lib/middleware/withAuth.ts
export function withAuth(handler: AuthenticatedHandler) {
  return async (req: NextRequest, context: any) => {
    const token = req.cookies.get('user-token')?.value;
    if (!token) return apiError('Unauthorized', 401);
    
    const payload = await verifyJWT(token);
    if (!payload) return apiError('Invalid token', 401);
    
    (req as any).user = payload;
    return handler(req, context);
  };
}

// src/lib/middleware/withAdmin.ts
export function withAdmin(handler: AuthenticatedHandler) {
  return withAuth(async (req, context) => {
    if ((req as any).user.role !== 'admin') {
      return apiError('Forbidden', 403);
    }
    return handler(req, context);
  });
}
```

## 3.5 OTP System

```typescript
// src/lib/utils/otp.ts
import crypto from 'crypto';

export function generateOTP(): string {
  return crypto.randomInt(100000, 999999).toString();
}

// src/lib/services/auth.service.ts
export async function sendOTP(phone: string) {
  await connectDB();
  
  // Rate limit: max 5 OTPs per phone per hour
  const recentCount = await OTPSession.countDocuments({
    phone,
    createdAt: { $gte: new Date(Date.now() - 60 * 60 * 1000) },
  });
  if (recentCount >= 5) throw new AppError('Too many OTP requests', 429);
  
  const otp = generateOTP();
  const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');
  
  await OTPSession.create({
    phone,
    otpHash: hashedOTP,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
    attempts: 0,
  });
  
  // Send via SMS provider
  await sendSMS(phone, `Your Kanpur Architects OTP is: ${otp}`);
  
  return { message: 'OTP sent successfully' };
}

export async function verifyOTP(phone: string, otp: string) {
  await connectDB();
  
  const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');
  
  const session = await OTPSession.findOne({
    phone,
    otpHash: hashedOTP,
    expiresAt: { $gte: new Date() },
    isUsed: false,
  });
  
  if (!session) {
    // Increment attempt counter on latest session
    await OTPSession.findOneAndUpdate(
      { phone, isUsed: false },
      { $inc: { attempts: 1 } },
      { sort: { createdAt: -1 } }
    );
    throw new AppError('Invalid or expired OTP', 400);
  }
  
  if (session.attempts >= 3) {
    throw new AppError('Max attempts exceeded. Request a new OTP.', 429);
  }
  
  session.isUsed = true;
  await session.save();
  
  // Find or create user
  let user = await User.findOne({ phone });
  if (!user) {
    user = await User.create({ phone, role: 'user' });
  }
  
  // Check if this phone belongs to an architect
  const architect = await Architect.findOne({ phone, isActive: true });
  if (architect) {
    user.role = 'architect';
    user.architectId = architect._id;
    await user.save();
  }
  
  const token = signJWT({
    userId: user._id,
    role: user.role,
    architectId: user.architectId,
  });
  
  return { token, user: { id: user._id, role: user.role, phone: user.phone } };
}
```

## 3.6 File Upload Flow

```
Client → Form with file input
  → FormData POST to /api/media/upload
    → Route Handler: verify auth, validate file type/size
      → Upload to Cloudinary (or S3)
        → Store metadata in Media collection
          → Return { url, publicId, mediaId }
```

**Why Cloudinary over self-hosted storage?** Cloudinary provides CDN delivery, on-the-fly image transformations (resize, crop, format conversion), and automatic optimization. Self-hosting images requires managing storage, CDN, and image processing — unnecessary complexity for this scale.

## 3.7 Error Handling

```typescript
// src/lib/utils/api-response.ts
export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
  }
}

export function apiSuccess(data: any, status = 200) {
  return NextResponse.json(
    { success: true, data },
    { status }
  );
}

export function apiError(error: any, status?: number) {
  const message = error instanceof AppError ? error.message : 'Internal server error';
  const statusCode = error instanceof AppError ? error.statusCode : (status || 500);
  
  // Log unexpected errors
  if (statusCode === 500) {
    console.error('[API Error]', error);
  }
  
  return NextResponse.json(
    { success: false, message },
    { status: statusCode }
  );
}
```

## 3.8 Caching Strategy

**Layer 1 — Next.js ISR cache.** Public pages cached at the edge. Revalidated on admin mutations via `revalidatePath()`.

**Layer 2 — In-memory LRU cache** for frequently accessed data:

```typescript
// src/lib/utils/cache.ts
import { LRUCache } from 'lru-cache';

const cache = new LRUCache<string, any>({
  max: 500,           // max entries
  ttl: 1000 * 60 * 5, // 5-minute TTL
});

export function getCached<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  const cached = cache.get(key);
  if (cached) return cached;
  
  const data = fetcher();
  cache.set(key, data);
  return data;
}
```

Used for: CMS page content, ad placements, SEO metadata. These change infrequently but are read on every request.

**Layer 3 — MongoDB query optimization.** Indexes (covered below) + `.lean()` on read queries to return plain objects instead of Mongoose documents.

**Future: Redis.** If the platform grows to multiple Node processes (horizontal scaling), the in-memory LRU won't share state. Swap in Redis with the same `getCached` interface — zero code changes in services.

## 3.9 Logging Strategy

```typescript
// src/lib/utils/logger.ts
const LOG_LEVELS = { error: 0, warn: 1, info: 2, debug: 3 };
const currentLevel = LOG_LEVELS[process.env.LOG_LEVEL || 'info'];

export const logger = {
  error: (msg: string, meta?: any) => {
    if (currentLevel >= LOG_LEVELS.error)
      console.error(JSON.stringify({ level: 'error', msg, ...meta, ts: new Date().toISOString() }));
  },
  warn: (msg: string, meta?: any) => { /* similar */ },
  info: (msg: string, meta?: any) => { /* similar */ },
  debug: (msg: string, meta?: any) => { /* similar */ },
};
```

**Why structured JSON logs?** They're parseable by log aggregators (Datadog, Grafana Loki, CloudWatch). Plain text logs require regex parsing.

## 3.10 Future Scalability Path

**Phase 1 (current):** Single Next.js app on Vercel/Railway. MongoDB Atlas. Cloudinary for media.

**Phase 2 (1000+ daily users):** Add Redis for caching and session storage. Add a background job queue (BullMQ) for email notifications and image processing.

**Phase 3 (10,000+ daily users):** Extract high-traffic APIs (architect search, event listing) into a standalone Fastify microservice. Add Elasticsearch for full-text search. Move to container-based deployment (Docker on ECS/GKE).

---

# STEP 4 — DATABASE DESIGN

## 4.1 Collections Overview

| Collection | Purpose | Indexed Fields |
|-----------|---------|---------------|
| `admins` | Admin accounts | `email` (unique) |
| `users` | Public users + architect accounts | `phone` (unique), `role` |
| `architects` | Architect profiles | `slug` (unique), `name` (text), `office.city` (text), `office.location` (2dsphere), `isActive`, `isDeleted` |
| `events` | Events | `slug` (unique), `startDate`, `endDate`, `status`, `isActive` |
| `banners` | Hero/page banners | `placement`, `isActive`, `startDate`, `endDate` |
| `ads` | Sponsor/ad units | `placement`, `isActive`, `startDate`, `endDate` |
| `cms_pages` | Dynamic CMS content | `slug` (unique) |
| `seo_metadata` | Per-page SEO data | `pageSlug` (unique) |
| `media` | Uploaded files metadata | `type`, `createdAt` |
| `inquiries` | Contact form submissions | `createdAt`, `isRead` |
| `otp_sessions` | OTP verification | `phone`, `expiresAt` (TTL index) |
| `notifications` | Admin notifications | `isRead`, `createdAt` |

## 4.2 Schema Definitions

### Admin

```typescript
const AdminSchema = new Schema({
  email:        { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  name:         { type: String, required: true },
  role:         { type: String, enum: ['superadmin', 'admin'], default: 'admin' },
  totpSecret:   { type: String },  // For 2FA
  lastLoginAt:  { type: Date },
  isActive:     { type: Boolean, default: true },
}, { timestamps: true });
```

### User

```typescript
const UserSchema = new Schema({
  phone:        { type: String, required: true, unique: true },
  name:         { type: String },
  email:        { type: String },
  role:         { type: String, enum: ['user', 'architect'], default: 'user' },
  architectId:  { type: Schema.Types.ObjectId, ref: 'Architect' },
  isActive:     { type: Boolean, default: true },
  isDeleted:    { type: Boolean, default: false },
  lastLoginAt:  { type: Date },
}, { timestamps: true });

UserSchema.index({ phone: 1 }, { unique: true });
UserSchema.index({ role: 1 });
```

### Architect

```typescript
const ArchitectSchema = new Schema({
  // Basic info (admin-managed)
  name:             { type: String, required: true },
  slug:             { type: String, required: true, unique: true },
  phone:            { type: String, required: true },
  email:            { type: String },
  profileImage:     { type: String },  // Cloudinary URL
  blurDataURL:      { type: String },  // 10px blur placeholder
  
  // Professional info
  designation:      { type: String },
  specializations:  [{ type: String }],  // e.g., ['Residential', 'Commercial', 'Interior']
  experience:       { type: Number },     // Years
  licenseNumber:    { type: String },
  
  // About
  about:            { type: String },     // Rich text (HTML)
  
  // Company info
  company: {
    name:           { type: String },
    logo:           { type: String },
    website:        { type: String },
    established:    { type: Number },
  },
  
  // Office location
  office: {
    address:        { type: String },
    city:           { type: String },
    state:          { type: String },
    pincode:        { type: String },
    location: {
      type:         { type: String, enum: ['Point'], default: 'Point' },
      coordinates:  { type: [Number] },  // [longitude, latitude]
    },
  },
  
  // Gallery
  gallery:          [{ url: String, caption: String, order: Number }],
  
  // Projects
  projects: [{
    title:          { type: String },
    description:    { type: String },
    images:         [{ type: String }],
    category:       { type: String },
  }],
  
  // Social links
  social: {
    website:        { type: String },
    linkedin:       { type: String },
    instagram:      { type: String },
    facebook:       { type: String },
  },
  
  // Admin controls
  isFeatured:       { type: Boolean, default: false },
  isActive:         { type: Boolean, default: true },
  isDeleted:        { type: Boolean, default: false },
  displayOrder:     { type: Number, default: 0 },
  
  // Membership
  membershipType:   { type: String, enum: ['regular', 'premium', 'life'], default: 'regular' },
  memberSince:      { type: Date },
  membershipExpiry: { type: Date },
}, { timestamps: true });

ArchitectSchema.index({ slug: 1 }, { unique: true });
ArchitectSchema.index({ name: 'text', 'office.city': 'text', 'company.name': 'text' });
ArchitectSchema.index({ 'office.location': '2dsphere' });
ArchitectSchema.index({ isActive: 1, isDeleted: 1 });
ArchitectSchema.index({ isFeatured: -1, displayOrder: 1 });
```

### Event

```typescript
const EventSchema = new Schema({
  title:          { type: String, required: true },
  slug:           { type: String, required: true, unique: true },
  description:    { type: String },       // Rich text
  shortDescription: { type: String },
  
  // Dates
  startDate:      { type: Date, required: true },
  endDate:        { type: Date, required: true },
  registrationDeadline: { type: Date },
  
  // Location
  venue:          { type: String },
  venueAddress:   { type: String },
  isOnline:       { type: Boolean, default: false },
  onlineLink:     { type: String },
  
  // Media
  bannerImage:    { type: String },
  gallery:        [{ type: String }],
  
  // Categorization
  category:       { type: String, enum: ['conference', 'workshop', 'seminar', 'social', 'agm', 'other'] },
  tags:           [{ type: String }],
  
  // Status
  status:         { type: String, enum: ['draft', 'published', 'cancelled'], default: 'draft' },
  isActive:       { type: Boolean, default: true },
  isDeleted:      { type: Boolean, default: false },
  
  // Metadata
  organizer:      { type: String },
  maxAttendees:   { type: Number },
  registrationRequired: { type: Boolean, default: false },
  
  // SEO
  metaTitle:      { type: String },
  metaDescription:{ type: String },
}, { timestamps: true });

EventSchema.index({ slug: 1 }, { unique: true });
EventSchema.index({ startDate: 1, endDate: 1 });
EventSchema.index({ status: 1, isActive: 1 });
EventSchema.index({ category: 1 });
```

### Banner

```typescript
const BannerSchema = new Schema({
  title:          { type: String, required: true },
  imageUrl:       { type: String, required: true },
  mobileImageUrl: { type: String },        // Separate mobile image
  linkUrl:        { type: String },
  linkTarget:     { type: String, enum: ['_self', '_blank'], default: '_blank' },
  placement:      { type: String, enum: ['homepage-hero', 'events-hero', 'membership-hero'], required: true },
  displayOrder:   { type: Number, default: 0 },
  
  // Scheduling
  startDate:      { type: Date },
  endDate:        { type: Date },
  isActive:       { type: Boolean, default: true },
  isDeleted:      { type: Boolean, default: false },
}, { timestamps: true });

BannerSchema.index({ placement: 1, isActive: 1, startDate: 1, endDate: 1 });
```

### Ad (Sponsor)

```typescript
const AdSchema = new Schema({
  companyName:    { type: String, required: true },
  logoUrl:        { type: String, required: true },
  redirectUrl:    { type: String, required: true },
  placement:      { type: [String], enum: [
    'homepage-sidebar', 'homepage-sponsors', 'homepage-footer',
    'events-sidebar', 'events-banner',
    'membership-sidebar',
    'architect-detail-sidebar',
    'global-footer'
  ]},
  displayOrder:   { type: Number, default: 0 },
  
  // Scheduling
  startDate:      { type: Date },
  endDate:        { type: Date },
  isActive:       { type: Boolean, default: true },
  isDeleted:      { type: Boolean, default: false },
  
  // Tracking
  impressions:    { type: Number, default: 0 },
  clicks:         { type: Number, default: 0 },
  
  // Type
  adType:         { type: String, enum: ['sponsor', 'advertisement', 'partner'], default: 'sponsor' },
}, { timestamps: true });

AdSchema.index({ placement: 1, isActive: 1, startDate: 1, endDate: 1 });
```

### CMS Page

```typescript
const CMSPageSchema = new Schema({
  slug:           { type: String, required: true, unique: true },
  title:          { type: String, required: true },
  pageType:       { type: String, enum: ['homepage', 'membership', 'about', 'contact', 'custom'] },
  
  sections: [{
    sectionId:    { type: String, required: true },  // e.g., 'hero', 'stats', 'about-intro'
    title:        { type: String },
    content:      { type: Schema.Types.Mixed },       // Flexible content per section type
    order:        { type: Number },
    isVisible:    { type: Boolean, default: true },
  }],
  
  isPublished:    { type: Boolean, default: false },
  isDeleted:      { type: Boolean, default: false },
}, { timestamps: true });

CMSPageSchema.index({ slug: 1 }, { unique: true });
```

### OTP Session

```typescript
const OTPSessionSchema = new Schema({
  phone:          { type: String, required: true },
  otpHash:        { type: String, required: true },
  attempts:       { type: Number, default: 0 },
  isUsed:         { type: Boolean, default: false },
  expiresAt:      { type: Date, required: true },
}, { timestamps: true });

// Auto-delete expired documents
OTPSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
OTPSessionSchema.index({ phone: 1, createdAt: -1 });
```

### Media

```typescript
const MediaSchema = new Schema({
  filename:       { type: String, required: true },
  url:            { type: String, required: true },
  publicId:       { type: String },           // Cloudinary public ID
  mimeType:       { type: String, required: true },
  size:           { type: Number },           // Bytes
  width:          { type: Number },
  height:         { type: Number },
  blurDataURL:    { type: String },
  alt:            { type: String },
  uploadedBy:     { type: Schema.Types.ObjectId, ref: 'Admin' },
  folder:         { type: String, default: 'general' },
  isDeleted:      { type: Boolean, default: false },
}, { timestamps: true });
```

### Inquiry (Contact Form)

```typescript
const InquirySchema = new Schema({
  name:           { type: String, required: true },
  email:          { type: String },
  phone:          { type: String, required: true },
  subject:        { type: String },
  message:        { type: String, required: true },
  isRead:         { type: Boolean, default: false },
  isArchived:     { type: Boolean, default: false },
  adminNotes:     { type: String },
}, { timestamps: true });

InquirySchema.index({ isRead: 1, createdAt: -1 });
```

### SEO Metadata

```typescript
const SEOMetadataSchema = new Schema({
  pageSlug:       { type: String, required: true, unique: true },  // e.g., 'homepage', 'architects', 'events'
  title:          { type: String },
  description:    { type: String },
  keywords:       [{ type: String }],
  ogTitle:        { type: String },
  ogDescription:  { type: String },
  ogImage:        { type: String },
  canonicalUrl:   { type: String },
  structuredData: { type: Schema.Types.Mixed },  // JSON-LD
}, { timestamps: true });
```

### Notification

```typescript
const NotificationSchema = new Schema({
  type:           { type: String, enum: ['inquiry', 'registration', 'event', 'system'] },
  title:          { type: String, required: true },
  message:        { type: String },
  link:           { type: String },
  isRead:         { type: Boolean, default: false },
  metadata:       { type: Schema.Types.Mixed },
}, { timestamps: true });

NotificationSchema.index({ isRead: 1, createdAt: -1 });
```

## 4.3 Slug Strategy

Slugs are generated from the title/name using:
1. Lowercase + replace spaces with hyphens
2. Remove special characters
3. Check for uniqueness — if "rajesh-sharma" exists, generate "rajesh-sharma-2"
4. Slugs are immutable after creation to preserve SEO URLs (changing slugs breaks Google indexing)

## 4.4 Soft Delete Strategy

All primary collections use `isDeleted: Boolean` + `deletedAt: Date`. Queries always filter `isDeleted: false`. Hard deletes only happen through a manual DB cleanup job. Reason: accidental deletion recovery, audit trail, referential integrity.

---

# STEP 5 — ADMIN PANEL ARCHITECTURE

## 5.1 Admin Navigation Structure

```
Dashboard (overview, stats, recent activity)
├── Architects
│   ├── All Architects (table with search/filter)
│   ├── Add New Architect
│   └── [Edit Architect]
├── Events
│   ├── All Events
│   ├── Add New Event
│   ├── Event Calendar View
│   └── [Edit Event]
├── Ads & Sponsors
│   ├── All Ads/Sponsors
│   ├── Add New Ad
│   └── [Edit Ad]
├── Banners
│   ├── All Banners
│   ├── Add New Banner
│   └── [Edit Banner]
├── CMS
│   ├── Homepage Sections
│   ├── Membership Page
│   ├── About Page
│   └── Contact Page
├── Media Library
├── Inquiries
│   ├── Unread
│   └── Archive
├── Users
│   └── Registered Users List
├── SEO Settings
│   └── Per-Page SEO Editor
└── Settings
    ├── General (site name, logo, contact info)
    ├── SMS Provider Config
    └── Admin Profile
```

## 5.2 Dashboard Analytics

The admin dashboard shows:
- Total registered architects (active vs inactive)
- Total registered users
- Unread inquiries count (with notification badge)
- Upcoming events count
- Active ads/sponsors count
- Recent activity log (last 10 actions: architect added, event created, etc.)
- Monthly user registration chart (simple bar chart using Recharts)

## 5.3 Admin Workflow — Architect Management

1. Admin navigates to Architects → Add New
2. Fills form: name, phone, email, designation, company info, office address, about, specializations, experience, membership type
3. Uploads profile photo (via Media Library or direct upload)
4. Optionally pins on map for geo coordinates
5. Submits → architect created with auto-generated slug
6. Architect can now log in with their phone number via OTP
7. Admin can edit any field at any time
8. Admin can toggle `isActive`, `isFeatured`
9. Admin can soft-delete

**Why can't architects edit their own profiles?** This is a business requirement — the association maintains quality control and consistency of member profiles. Architects see their info in read-only mode on their dashboard. They can contact admin to request changes.

## 5.4 Admin Data Table Component

A reusable `<DataTable>` component (built on ShadCN Table + TanStack Table) used across all admin list pages:

- Sortable columns
- Server-side pagination
- Search input (debounced, triggers API call)
- Column visibility toggles
- Row actions (edit, delete, toggle active)
- Bulk actions (activate, deactivate, delete selected)
- Export to CSV

---

# STEP 6 — API DESIGN

## 6.1 API Conventions

- Base: `/api/`
- Versioning: Not needed initially (monolithic, single consumer). Add `/api/v1/` only if a mobile app is introduced.
- All responses follow: `{ success: boolean, data?: any, message?: string, pagination?: {...} }`
- Authentication via httpOnly cookies (`user-token`, `admin-token`)
- Validation errors return: `{ success: false, message: string, errors?: { field: string, message: string }[] }`

## 6.2 Complete API Endpoint List

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/send-otp` | None | Send OTP to phone |
| POST | `/api/auth/verify-otp` | None | Verify OTP, return JWT |
| POST | `/api/auth/admin-login` | None | Admin email+password login |
| GET | `/api/auth/me` | User/Admin | Get current user info |
| POST | `/api/auth/logout` | User/Admin | Clear auth cookie |

**POST /api/auth/send-otp**
```
Request:  { "phone": "+919876543210" }
Response: { "success": true, "message": "OTP sent", "data": { "expiresIn": 300 } }
Errors:   429 Too Many Requests | 400 Invalid phone format
```

**POST /api/auth/verify-otp**
```
Request:  { "phone": "+919876543210", "otp": "123456" }
Response: { "success": true, "data": { "user": { "id", "role", "phone" } } }
          Sets httpOnly cookie: user-token
Errors:   400 Invalid OTP | 429 Max attempts exceeded
```

### Architects

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/architects` | None | List architects (paginated, filterable) |
| GET | `/api/architects/[id]` | None | Get single architect by ID or slug |
| POST | `/api/architects` | Admin | Create architect |
| PATCH | `/api/architects/[id]` | Admin | Update architect |
| DELETE | `/api/architects/[id]` | Admin | Soft delete architect |
| GET | `/api/architects/search` | None | Full-text + geo search |
| PATCH | `/api/architects/[id]/toggle-featured` | Admin | Toggle featured status |

**GET /api/architects**
```
Query params: ?page=1&limit=12&q=search&location=kanpur&specialization=residential&featured=true
Response: {
  "success": true,
  "data": [...],
  "pagination": { "page": 1, "limit": 12, "total": 45, "totalPages": 4 }
}
```

**POST /api/architects**
```
Request: {
  "name": "Ar. Rajesh Sharma",
  "phone": "+919876543210",
  "email": "rajesh@example.com",
  "designation": "Principal Architect",
  "specializations": ["Residential", "Commercial"],
  "experience": 15,
  "about": "<p>Experienced architect...</p>",
  "company": { "name": "Sharma Associates", "established": 2005 },
  "office": {
    "address": "123 Mall Road",
    "city": "Kanpur",
    "state": "Uttar Pradesh",
    "pincode": "208001",
    "location": { "type": "Point", "coordinates": [80.3318, 26.4499] }
  },
  "membershipType": "premium",
  "profileImage": "media_id_here"
}
Response: { "success": true, "data": { "id": "...", "slug": "rajesh-sharma", ... } }
```

### Events

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/events` | None | List events (paginated, filterable) |
| GET | `/api/events/[id]` | None | Get single event |
| POST | `/api/events` | Admin | Create event |
| PATCH | `/api/events/[id]` | Admin | Update event |
| DELETE | `/api/events/[id]` | Admin | Soft delete event |
| GET | `/api/events/upcoming` | None | Get upcoming events |
| GET | `/api/events/calendar` | None | Get events for calendar view (month range) |

**GET /api/events/calendar**
```
Query params: ?month=2026-06
Response: {
  "success": true,
  "data": [
    { "id": "...", "title": "...", "startDate": "...", "endDate": "...", "category": "..." }
  ]
}
```

### Ads & Sponsors

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/ads` | Admin | List all ads (admin) |
| GET | `/api/ads/by-placement` | None | Get active ads for a placement |
| POST | `/api/ads` | Admin | Create ad |
| PATCH | `/api/ads/[id]` | Admin | Update ad |
| DELETE | `/api/ads/[id]` | Admin | Soft delete ad |
| GET | `/api/ads/click/[id]` | None | Track click and redirect |

**GET /api/ads/by-placement**
```
Query params: ?placement=homepage-sponsors
Response: { "success": true, "data": [...active ads with logo, redirect URL, company name] }
```

**GET /api/ads/click/[id]**
```
Response: 302 redirect to ad.redirectUrl
Side effect: increment ad.clicks
```

### Banners

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/banners` | Admin | List all banners |
| GET | `/api/banners/by-placement` | None | Get active banners for placement |
| POST | `/api/banners` | Admin | Create banner |
| PATCH | `/api/banners/[id]` | Admin | Update banner |
| DELETE | `/api/banners/[id]` | Admin | Soft delete banner |

### CMS

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/cms` | Admin | List all CMS pages |
| GET | `/api/cms/[slug]` | None | Get CMS page by slug |
| PATCH | `/api/cms/[slug]` | Admin | Update CMS page |

### Media

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/media` | Admin | List media (paginated) |
| POST | `/api/media/upload` | Admin | Upload file |
| DELETE | `/api/media/[id]` | Admin | Soft delete media |

### Other

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/inquiries` | None | Submit contact form |
| GET | `/api/inquiries` | Admin | List inquiries |
| PATCH | `/api/inquiries/[id]` | Admin | Mark read, add notes |
| GET | `/api/seo/[slug]` | None | Get SEO metadata for page |
| PATCH | `/api/seo/[slug]` | Admin | Update SEO metadata |

---

# STEP 7 — EVENT SYSTEM DESIGN

## 7.1 Event Status Logic

Status is a stored field (not computed) with three values: `draft`, `published`, `cancelled`. The temporal classification (upcoming/ongoing/past) is computed at query time.

```typescript
// Service-level query helpers
function getUpcomingEvents() {
  return Event.find({
    status: 'published',
    isActive: true,
    startDate: { $gte: new Date() },
  }).sort({ startDate: 1 });
}

function getPastEvents() {
  return Event.find({
    status: 'published',
    isActive: true,
    endDate: { $lt: new Date() },
  }).sort({ endDate: -1 });
}

function getOngoingEvents() {
  const now = new Date();
  return Event.find({
    status: 'published',
    isActive: true,
    startDate: { $lte: now },
    endDate: { $gte: now },
  });
}
```

**Why store `status` but compute temporal classification?** Status is a deliberate admin choice (draft vs published vs cancelled). Temporal state is time-dependent and would require a cron job to keep accurate. Computing it at query time is always correct.

## 7.2 Event Calendar Architecture

Frontend uses a lightweight calendar library (react-day-picker or a custom component) that fetches events for the visible month range via `/api/events/calendar?month=2026-06`. Returns minimal event data (id, title, startDate, endDate, category) for dots/indicators on calendar dates. Clicking a date shows that day's events in a list below.

## 7.3 Event Filtering

```
GET /api/events?category=workshop&from=2026-06-01&to=2026-06-30&status=upcoming
```

Available filters: category, date range, temporal status (upcoming/past/ongoing), search text.

## 7.4 Reminder Architecture (Future)

Design for future without implementing now:
- `EventReminder` collection: `{ eventId, userId, reminderAt, isSent }`
- Background job (BullMQ) runs every minute, finds unsent reminders where `reminderAt <= now`, sends SMS/push, marks as sent
- Not in MVP — but the event schema already supports `registrationRequired` and date fields to enable this

---

# STEP 8 — ADS/BANNER SYSTEM DESIGN

## 8.1 Ad Placement Engine

```typescript
// src/lib/services/ad.service.ts
export async function getAdsByPlacement(placement: string) {
  await connectDB();
  const now = new Date();
  
  return getCached(`ads:${placement}`, () =>
    Ad.find({
      placement: placement,
      isActive: true,
      isDeleted: false,
      $or: [
        { startDate: { $lte: now }, endDate: { $gte: now } },
        { startDate: null, endDate: null }, // No schedule = always active
      ],
    })
    .sort({ displayOrder: 1 })
    .lean()
  );
}
```

## 8.2 Frontend Ad Component

```tsx
// src/components/ads/AdPlacement.tsx
interface AdPlacementProps {
  placement: string;
  layout?: 'horizontal' | 'vertical' | 'grid';
}

// Server Component — no client JS for ad rendering
export default async function AdPlacement({ placement, layout = 'horizontal' }: AdPlacementProps) {
  const ads = await getAdsByPlacement(placement);
  if (!ads.length) return null;
  
  return (
    <div className={layoutStyles[layout]}>
      {ads.map(ad => (
        <a
          key={ad._id}
          href={`/api/ads/click/${ad._id}`}
          target="_blank"
          rel="noopener noreferrer sponsored"
        >
          <Image src={ad.logoUrl} alt={ad.companyName} ... />
        </a>
      ))}
    </div>
  );
}
```

**Why `rel="sponsored"`?** Google requires the `sponsored` attribute on paid links to avoid SEO penalties.

## 8.3 Click Tracking

```typescript
// /api/ads/click/[id]/route.ts
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const ad = await Ad.findByIdAndUpdate(
    params.id,
    { $inc: { clicks: 1 } },
    { new: true }
  );
  
  if (!ad) return NextResponse.redirect(new URL('/', req.url));
  
  return NextResponse.redirect(new URL(ad.redirectUrl));
}
```

## 8.4 Impression Tracking

Impressions are incremented via a lightweight beacon API:

```typescript
// /api/ads/impression/route.ts
export async function POST(req: NextRequest) {
  const { adIds } = await req.json();
  await Ad.updateMany(
    { _id: { $in: adIds } },
    { $inc: { impressions: 1 } }
  );
  return new NextResponse(null, { status: 204 });
}
```

Called from a client-side `IntersectionObserver` when ads scroll into view.

## 8.5 Scheduling

Admin sets `startDate` and `endDate` on ads. The query filter automatically handles activation/deactivation based on current date — no cron job needed. Admin can also manually toggle `isActive`.

---

# STEP 9 — UI/UX SYSTEM DESIGN

## 9.1 Design Direction

**Aesthetic: Refined Professional — Architectural Precision.** Think clean lines, generous whitespace, precise grid alignment, subtle material textures. The design should feel like an architect's portfolio — precise, confident, premium.

## 9.2 Color System

```css
:root {
  /* Primary — Deep Charcoal (authority, professionalism) */
  --primary-900: #1a1a2e;
  --primary-800: #16213e;
  --primary-700: #0f3460;
  --primary-600: #1a508b;
  
  /* Accent — Warm Gold (trust, prestige) */
  --accent-500: #c4a35a;
  --accent-400: #d4b76a;
  --accent-300: #e8d5a3;
  
  /* Neutral — Warm Grays */
  --neutral-50: #fafaf8;
  --neutral-100: #f5f5f0;
  --neutral-200: #e8e8e0;
  --neutral-300: #d4d4cc;
  --neutral-500: #8a8a80;
  --neutral-700: #4a4a44;
  --neutral-900: #1a1a16;
  
  /* Semantic */
  --success: #2d8a4e;
  --warning: #d4a72c;
  --error: #c23b22;
  --info: #2563eb;
}
```

**Why warm tones over cool blue-gray?** Architecture is about physical spaces and materials — warm colors evoke stone, wood, and natural materials. Cool tech-blue would look like a SaaS dashboard, not an architecture association.

## 9.3 Typography

```css
/* Display: Playfair Display — classic serif with architectural authority */
--font-display: 'Playfair Display', serif;

/* Body: DM Sans — clean geometric sans-serif, highly legible */
--font-body: 'DM Sans', sans-serif;

/* Mono (admin): JetBrains Mono — for data tables and IDs */
--font-mono: 'JetBrains Mono', monospace;
```

**Scale:**
- Display/Hero: 48px / 56px line-height (desktop), 32px / 40px (mobile)
- H1: 36px / 44px
- H2: 28px / 36px
- H3: 22px / 30px
- Body: 16px / 26px
- Small: 14px / 22px
- Caption: 12px / 18px

## 9.4 Spacing System

8px base grid. All spacing uses multiples of 8:
- `xs: 4px` (half-step, exceptions only)
- `sm: 8px`
- `md: 16px`
- `lg: 24px`
- `xl: 32px`
- `2xl: 48px`
- `3xl: 64px`
- `4xl: 96px`

Section padding: `96px` top/bottom on desktop, `48px` on mobile.

## 9.5 Card System

**Architect Card:**
- Subtle cream/warm-white background
- Architect photo with consistent aspect ratio (3:4)
- Name (display font), designation, company
- Specialization tags (small badges)
- Location with pin icon
- Hover: subtle elevation increase + warm gold border accent

**Event Card:**
- Date displayed as a large, styled badge (day number + month abbreviation)
- Title, short description, venue
- Category tag
- Status indicator (upcoming: green, past: neutral, cancelled: red)

## 9.6 Form UX

- All forms use React Hook Form + Zod validation
- Inline validation errors appear below fields on blur
- Submit button shows loading spinner during submission
- Success/error toast notifications
- Multi-step forms for complex admin forms (architect creation): Basic Info → Professional → Location → Media → Review
- Auto-save draft for long forms (localStorage)

## 9.7 Mobile UX

- Bottom sheet navigation for mobile (instead of hamburger menu for key actions)
- Touch-friendly filter chips instead of dropdowns
- Swipeable image galleries
- Sticky search bar on listing pages
- Tap-to-call on phone numbers
- Tap-to-navigate on addresses (opens Google Maps)

## 9.8 Animation Strategy

- Page transitions: subtle fade-in (150ms ease-out)
- Card hover: translateY(-2px) + shadow increase (200ms)
- Staggered list loading: cards appear with 50ms delay between each
- Skeleton loading screens on all data-fetching pages
- No heavy animations — performance over spectacle for an information-dense platform

## 9.9 Trust-Building UI Patterns

- "Established Since [Year]" badge on homepage
- Member count displayed prominently
- Association logo in header and footer
- Official registration number in footer
- SSL badge (automatic via HTTPS)
- "Verified Member" badge on featured architects
- Photo gallery of past events (social proof)

---

# STEP 10 — SPRINT PLANNING

**Sprint Duration:** 2 weeks per sprint  
**Team Assumption:** 1–2 full-stack developers

---

## Sprint 1 — Foundation (Weeks 1–2)

**Objectives:** Project scaffolding, auth system, database setup, basic layout.

**Tasks:**
- Initialize Next.js project with TypeScript, Tailwind, ShadCN
- Configure ESLint, Prettier, Husky, commitlint
- Set up MongoDB Atlas + Mongoose connection singleton
- Create all Mongoose models (schemas, indexes)
- Implement OTP auth flow (send-otp, verify-otp, JWT, cookies)
- Implement admin login (email+password)
- Build Edge Middleware for route protection
- Create root layout, public layout, auth layout
- Build Header, Footer, Logo, MobileNav components
- Set up AuthProvider, QueryProvider, ToastProvider
- Create standardized API response helpers
- Deploy to Vercel (staging environment)

**Deliverables:** Auth system working end-to-end. Protected routes functional. Empty shell deployed.

**Dependencies:** MongoDB Atlas cluster provisioned. SMS provider account (MSG91/Twilio). Cloudinary account.

**Risks:** SMS provider integration delays. OTP delivery reliability.

**Testing:** Unit tests for JWT utilities, OTP generation. Manual testing of auth flow.

---

## Sprint 2 — Admin Panel Core + Architect Management (Weeks 3–4)

**Objectives:** Admin panel foundation, architect CRUD, media uploads.

**Tasks:**
- Build AdminLayout (sidebar, header, breadcrumbs)
- Build admin dashboard with stats cards
- Build reusable DataTable component
- Implement media upload flow (Cloudinary integration)
- Build MediaPicker component (modal with gallery)
- Create architect CRUD APIs (all endpoints)
- Build ArchitectForm (multi-step)
- Build architect list page with search, filter, pagination
- Build architect edit page
- Implement slug generation utility
- Implement soft delete flow
- Add on-demand ISR revalidation on architect mutations

**Deliverables:** Admin can add, edit, list, deactivate architects. Media upload works.

**Dependencies:** Sprint 1 complete. Cloudinary configured.

**Risks:** Multi-step form complexity. Image upload edge cases (large files, slow networks).

**Testing:** API tests for architect CRUD. Form validation tests. Upload tests.

---

## Sprint 3 — Public Frontend + Architect Pages (Weeks 5–6)

**Objectives:** Public-facing homepage, architect listing, architect detail page.

**Tasks:**
- Build homepage with CMS-driven sections (hero, stats, featured architects, sponsors, CTA)
- Build HeroSection with banner carousel
- Build ArchitectGrid and ArchitectCard components
- Build architect listing page with filters (location, specialization, search)
- Build architect detail page (profile, gallery, map, projects)
- Implement AdPlacement component for sponsor logos
- Build SponsorsBar component
- Set up SEO: generateMetadata, JSON-LD, sitemap.ts, robots.ts
- Build contact page with ContactForm
- Implement inquiry submission API
- Responsive testing and fixes

**Deliverables:** Public homepage live. Architect listing and detail pages. Contact form working.

**Dependencies:** Sprint 2 complete (architects in database). Design assets (logo, brand colors finalized).

**Risks:** SEO misconfigurations. Performance issues with image-heavy pages.

**Testing:** Lighthouse audits. Cross-browser testing. Mobile responsiveness testing.

---

## Sprint 4 — Events System + CMS (Weeks 7–8)

**Objectives:** Complete event management, CMS admin panel, banner management.

**Tasks:**
- Create event CRUD APIs
- Build EventForm (admin)
- Build event list and edit pages (admin)
- Build event calendar view (admin)
- Build public events listing page with filters
- Build public event detail page
- Build EventCalendar client component
- Implement upcoming/past/ongoing logic
- Build CMS management pages (admin)
- Build CMS editing interface for homepage sections
- Build banner CRUD APIs and admin pages
- Build BannerForm component
- Hook up CMS data to public homepage sections

**Deliverables:** Events system end-to-end. CMS sections editable. Banners manageable.

**Dependencies:** Sprint 3 complete.

**Risks:** Calendar component complexity. CMS flexibility vs complexity tradeoff.

**Testing:** Event date logic tests. CMS content rendering tests.

---

## Sprint 5 — Ads System + Architect Dashboard + Search (Weeks 9–10)

**Objectives:** Ad/sponsor management, architect dashboard, search optimization.

**Tasks:**
- Create ad CRUD APIs
- Build AdForm (admin)
- Build ad management pages (admin) with placement preview
- Implement ad click tracking and impression tracking
- Build ad analytics section (clicks, impressions per ad)
- Build architect dashboard layout and pages
- Architect dashboard: read-only profile view, events list, membership info
- Implement geo-based architect search (2dsphere queries)
- Build ArchitectMap component (Google Maps / Leaflet)
- Build advanced search page with map view
- SEO metadata admin panel
- Implement notification system (new inquiries → admin notification)

**Deliverables:** Ads system complete. Architect dashboard. Search with map.

**Dependencies:** Sprint 4 complete. Google Maps API key (if using Google Maps).

**Risks:** Map integration complexity. Ad placement logic edge cases.

**Testing:** Ad scheduling tests (edge cases around date boundaries). Geo-query tests.

---

## Sprint 6 — Polish, Performance, Security, Launch (Weeks 11–12)

**Objectives:** Production hardening, performance optimization, security audit, launch.

**Tasks:**
- Rate limiting on all API routes
- Input sanitization audit (XSS prevention)
- Security headers (CSP, HSTS, etc.)
- Error boundary components (error.tsx, not-found.tsx)
- 404 and 500 page designs
- Performance optimization: image optimization audit, bundle analysis, lazy loading
- Lighthouse score optimization (target: 90+ all categories)
- Accessibility audit and fixes
- Cross-browser testing (Chrome, Firefox, Safari, Edge, mobile browsers)
- Admin user management page
- Admin settings page
- Environment variable documentation
- README and deployment documentation
- Staging → Production deployment
- DNS configuration, SSL verification
- Smoke testing on production
- Handoff documentation

**Deliverables:** Production-ready platform. Documentation. Live deployment.

**Dependencies:** All previous sprints complete. Domain and DNS access. Production environment provisioned.

**Risks:** Last-minute performance issues. Browser compatibility bugs. DNS propagation delays.

**Testing:** Full regression testing. Security penetration testing (basic). Performance benchmarks.

---

# STEP 11 — DEVOPS & DEPLOYMENT

## 11.1 Hosting Comparison

| Factor | Vercel | Railway | DigitalOcean | AWS |
|--------|--------|---------|-------------|-----|
| Next.js support | Native (built by same team) | Good (Dockerfile) | Manual (Docker) | Manual (Docker on ECS/EC2) |
| Deployment complexity | Zero-config | Low | Medium | High |
| Cost (MVP stage) | Free tier generous | ~$5/mo | ~$12/mo | ~$20+/mo |
| Scaling | Automatic serverless | Manual scaling | Manual scaling | Auto-scaling (complex setup) |
| Edge functions | Yes (middleware) | No | No | Yes (Lambda@Edge) |
| CDN | Built-in (global edge) | None (add Cloudflare) | None (add Cloudflare) | CloudFront |
| CI/CD | Built-in (Git push) | Built-in | GitHub Actions needed | CodePipeline/GitHub Actions |
| MongoDB Atlas integration | Via env vars | Via env vars | Via env vars | VPC peering possible |
| DevOps overhead | Minimal | Low | Medium | High |

## 11.2 Recommendation: Vercel + MongoDB Atlas + Cloudinary

**Why Vercel for THIS project:**
- Next.js is Vercel's product — zero-config deployment, optimal builds, edge caching
- ISR, on-demand revalidation, middleware all work natively
- Free tier handles initial traffic easily
- Pro plan ($20/month) handles production traffic with analytics
- No Docker, no server management, no Nginx configuration
- Automatic HTTPS, preview deployments on PRs

**When to move away from Vercel:** If you need long-running background jobs (>60s), WebSocket connections, or self-hosted data sovereignty requirements. At that point, move to Railway or DigitalOcean with Docker.

## 11.3 Deployment Flow

```
Developer pushes to GitHub
  → Vercel detects push
    → main branch → production deployment
    → feature branch → preview deployment (unique URL)
  → Build: next build (TypeScript check, linting)
  → Deploy: serverless functions + static assets to edge
  → URL available in ~60 seconds
```

## 11.4 Environment Management

```
.env.local          → Local development (never committed)
.env.staging        → Staging (set in Vercel project settings)
.env.production     → Production (set in Vercel project settings)
```

Required environment variables:
```
MONGODB_URI=mongodb+srv://...
JWT_SECRET=...
JWT_ADMIN_SECRET=...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
SMS_API_KEY=...
SMS_SENDER_ID=...
NEXT_PUBLIC_SITE_URL=https://kanpurarchitects.com
NEXT_PUBLIC_GOOGLE_MAPS_KEY=...
```

**Validation:** `src/lib/config/env.ts` uses Zod to validate all env vars at build time. Missing vars cause build failure — not runtime surprises.

## 11.5 Backup Strategy

- **MongoDB Atlas:** Automatic daily backups with point-in-time recovery (included in M10+ clusters)
- **Cloudinary:** Media is CDN-hosted with redundancy built in
- **Code:** GitHub (source of truth), Vercel keeps deployment history
- **Manual exports:** Monthly CSV export of critical data (architects, events) via admin panel

## 11.6 Monitoring

- **Vercel Analytics:** Web vitals, page load times, error rates (built-in)
- **Vercel Logs:** Function execution logs, errors
- **MongoDB Atlas Monitoring:** Query performance, connection pool, storage
- **Uptime monitoring:** UptimeRobot or Better Uptime (free tier) — ping every 5 minutes
- **Error tracking:** Sentry (free tier, 5K events/month) — catches unhandled errors with stack traces

---

# STEP 12 — SECURITY ARCHITECTURE

## 12.1 OTP Security

- OTPs are hashed (SHA-256) before storage — plaintext never in database
- 5-minute expiry (configurable via env)
- Maximum 3 verification attempts per OTP
- Maximum 5 OTP requests per phone per hour (rate limit)
- OTP sessions auto-deleted via MongoDB TTL index
- Phone number validation (regex for Indian numbers)

## 12.2 JWT Security

- Separate secrets for user tokens and admin tokens
- Short expiry: user tokens 7 days, admin tokens 24 hours
- Stored in httpOnly, Secure, SameSite=Lax cookies (immune to XSS)
- Token payload: minimal (userId, role, architectId) — no sensitive data
- No refresh token initially (re-login on expiry). Add refresh tokens if user complaints arise.

## 12.3 Route Protection

- Edge Middleware checks cookies on every protected route request (server-side, cannot be bypassed by client)
- API middleware (withAuth, withAdmin) independently verifies JWT on every API call — defense in depth
- RBAC: admin-only routes return 403, not 404 (don't hide route existence from authorized users who might have wrong role)

## 12.4 API Security

- All inputs validated with Zod before processing
- MongoDB injection prevention: Mongoose parameterizes queries (no raw string interpolation)
- XSS prevention: React auto-escapes output. Rich text (about sections) sanitized with DOMPurify before storage.
- CSRF: SameSite=Lax cookies prevent CSRF on state-changing requests from cross-origin
- Rate limiting: in-memory rate limiter (sliding window) on auth endpoints, contact form, search

```typescript
// src/lib/middleware/withRateLimit.ts
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function withRateLimit(limit: number, windowMs: number) {
  return (handler: Function) => async (req: NextRequest, ...args: any[]) => {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    const key = `${ip}:${req.nextUrl.pathname}`;
    const now = Date.now();
    
    const entry = rateLimitMap.get(key);
    if (entry && entry.resetAt > now) {
      if (entry.count >= limit) {
        return NextResponse.json(
          { success: false, message: 'Too many requests' },
          { status: 429 }
        );
      }
      entry.count++;
    } else {
      rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    }
    
    return handler(req, ...args);
  };
}
```

## 12.5 Upload Security

- File type validation: check MIME type AND file extension (double validation)
- Max file size: 2MB for profile photos, 5MB for banners, 10MB for documents
- Cloudinary handles virus scanning and sanitization
- Files are never stored on the Next.js server filesystem — streamed directly to Cloudinary
- Filenames are sanitized (stripped of special characters, truncated)

## 12.6 Admin Protection

- Admin login uses email + bcrypt-hashed password
- Future: TOTP (Google Authenticator) as second factor
- Admin session shorter (24h) than user session (7d)
- Admin actions logged with timestamp and admin ID (audit trail in a future sprint)
- Admin cannot be created via API — seed script or direct DB insert only

## 12.7 Security Headers

```typescript
// next.config.ts
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
];
```

## 12.8 DDoS Protection

- Vercel provides DDoS protection at the infrastructure level (included)
- Application-level rate limiting as described above
- Cloudflare can be added as a DNS proxy for additional protection (free tier)

---

# STEP 13 — PRODUCTION READINESS

## 13.1 Scalability Checklist

- [ ] MongoDB indexes created for all query patterns
- [ ] Database connection pooling configured (Mongoose default: 100)
- [ ] ISR configured with appropriate revalidation intervals
- [ ] Images served via CDN (Cloudinary)
- [ ] API responses paginated (no unbounded queries)
- [ ] `.lean()` used on all read queries
- [ ] LRU cache on frequently accessed data (CMS pages, ads)
- [ ] Bundle size under 200KB first-load JS (check with `next build`)
- [ ] No N+1 queries (use `.populate()` or separate batch queries)

## 13.2 Performance Checklist

- [ ] Lighthouse Performance score > 90
- [ ] Largest Contentful Paint < 2.5s
- [ ] First Input Delay < 100ms
- [ ] Cumulative Layout Shift < 0.1
- [ ] Images use Next.js `<Image>` with proper `sizes` prop
- [ ] Fonts preloaded with `next/font`
- [ ] No layout shifts from dynamically loaded content (skeleton screens)
- [ ] Critical CSS inlined (Tailwind handles this)
- [ ] JavaScript bundle analyzed with `@next/bundle-analyzer`
- [ ] No unused dependencies (`npx depcheck`)

## 13.3 SEO Checklist

- [ ] Every public page has unique `<title>` and `<meta name="description">`
- [ ] Open Graph and Twitter Card tags on all pages
- [ ] JSON-LD structured data (Organization, Person, Event schemas)
- [ ] Sitemap.xml generated dynamically
- [ ] Robots.txt configured (allow public, disallow admin)
- [ ] Canonical URLs on every page
- [ ] Alt text on all images
- [ ] H1 tag present and unique on every page
- [ ] Clean URL structure (no query params for primary content)
- [ ] 301 redirects for any changed URLs
- [ ] Google Search Console verified
- [ ] Mobile-friendly (Google Mobile-Friendly Test)

## 13.4 Security Checklist

- [ ] All env vars validated at build time
- [ ] No secrets in client-side code (check `NEXT_PUBLIC_` prefix usage)
- [ ] All API inputs validated with Zod
- [ ] Rich text sanitized with DOMPurify
- [ ] Rate limiting on auth and form endpoints
- [ ] HttpOnly + Secure + SameSite cookies
- [ ] Security headers configured
- [ ] File upload type and size validation
- [ ] Admin cannot be created via API
- [ ] No sensitive data in JWT payload
- [ ] MongoDB connection string uses TLS

## 13.5 Testing Checklist

- [ ] Unit tests for all utility functions (JWT, OTP, slug, API response helpers)
- [ ] Integration tests for all API routes (happy path + error cases)
- [ ] E2E tests for critical user flows (login, contact form, architect listing)
- [ ] Admin flow E2E tests (add architect, create event)
- [ ] Mobile responsiveness tested on real devices
- [ ] Cross-browser tested (Chrome, Firefox, Safari, Edge)
- [ ] Accessibility tested with axe-core
- [ ] Load tested with basic tool (k6 or artillery)

## 13.6 Maintainability Checklist

- [ ] README with setup instructions, architecture overview, env var docs
- [ ] API documentation (generated from Zod schemas or manual Markdown)
- [ ] Component documentation (Storybook optional, JSDoc comments minimum)
- [ ] Database migration strategy documented (for schema changes)
- [ ] Deployment runbook (how to deploy, rollback, check logs)
- [ ] Error monitoring configured (Sentry)
- [ ] Uptime monitoring configured
- [ ] Dependency update strategy (Renovate or Dependabot)

---

# STEP 14 — CODE QUALITY

## 14.1 ESLint Configuration

```json
{
  "extends": [
    "next/core-web-vitals",
    "next/typescript",
    "plugin:@typescript-eslint/recommended"
  ],
  "rules": {
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "warn",
    "prefer-const": "error",
    "no-console": ["warn", { "allow": ["error", "warn"] }],
    "react/no-unescaped-entities": "off"
  }
}
```

## 14.2 Prettier Configuration

```json
{
  "semi": true,
  "trailingComma": "all",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "endOfLine": "lf",
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

`prettier-plugin-tailwindcss` automatically sorts Tailwind classes in a consistent order.

## 14.3 Husky + Commitlint

```bash
# .husky/pre-commit
npx lint-staged

# .husky/commit-msg
npx commitlint --edit $1
```

```json
// lint-staged.config.js
{
  "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
  "*.{json,md,css}": ["prettier --write"]
}
```

```json
// commitlint.config.js
{
  "extends": ["@commitlint/config-conventional"]
}
```

Commit format: `type(scope): description`

Examples:
- `feat(architects): add geo-search API endpoint`
- `fix(auth): handle expired OTP edge case`
- `chore(deps): update next.js to 15.x`
- `docs(readme): add deployment instructions`

## 14.4 Testing Architecture

**Framework: Vitest** (for unit + integration tests) — faster than Jest, native ESM support, compatible with Next.js.

**E2E: Playwright** — cross-browser, reliable, built-in test generator.

```
tests/
├── unit/
│   ├── utils/
│   │   ├── jwt.test.ts
│   │   ├── otp.test.ts
│   │   ├── slug.test.ts
│   │   └── api-response.test.ts
│   └── services/
│       ├── architect.service.test.ts
│       └── event.service.test.ts
├── integration/
│   ├── api/
│   │   ├── auth.test.ts
│   │   ├── architects.test.ts
│   │   ├── events.test.ts
│   │   └── ads.test.ts
│   └── db/
│       └── models.test.ts
└── e2e/
    ├── auth.spec.ts
    ├── homepage.spec.ts
    ├── architect-listing.spec.ts
    └── admin-architect-crud.spec.ts
```

**Testing strategy by priority:**
1. Unit tests for utilities (high value, low cost) — target 100% coverage
2. Integration tests for API routes (medium value, medium cost) — target all happy paths + key error cases
3. E2E tests for critical flows (high value, high cost) — target top 5 user journeys
4. Visual regression tests (optional, add later with Playwright screenshot comparison)

---

# APPENDIX — Architecture Decision Records (ADR)

## ADR-001: Next.js Monolith over Separate Frontend/Backend

**Decision:** Keep frontend and backend in a single Next.js application.  
**Rationale:** Team size (1-2 devs), shared TypeScript types, Server Components calling DB directly, simpler deployment.  
**Tradeoff:** Backend cannot scale independently. Mitigated by the service-layer abstraction enabling future extraction.

## ADR-002: MongoDB over PostgreSQL

**Decision:** Use MongoDB.  
**Rationale:** Architect profiles have variable structures (some have projects, some don't). CMS content is inherently schemaless. MongoDB's flexible documents fit this better than rigid SQL tables. The platform doesn't need complex joins or transactions.  
**Tradeoff:** No ACID transactions for multi-document operations. Mitigated by designing documents to be self-contained (embed rather than reference where possible).

## ADR-003: Custom CMS over Headless CMS

**Decision:** Build custom CMS admin pages.  
**Rationale:** Content model is domain-specific (architect profiles, event management, ad placements). A headless CMS would require extensive plugin development. Custom gives full control over the admin UX.  
**Tradeoff:** More development time upfront. Mitigated by keeping CMS scope narrow (no blog, limited page types).

## ADR-004: OTP-Only Authentication

**Decision:** Phone OTP as the sole public auth method (no email/password).  
**Rationale:** Target users (architects in Kanpur) are more comfortable with phone-based auth. Eliminates password management, reset flows, and related security concerns. Indian SMS delivery is reliable and cheap.  
**Tradeoff:** Users without Indian phone numbers can't register. Acceptable for a regional association platform.

## ADR-005: Cloudinary over S3 for Media

**Decision:** Use Cloudinary for all media storage.  
**Rationale:** On-the-fly transformations (resize, crop, format), CDN delivery, no infrastructure to manage. S3 + CloudFront + image processing lambda is more complex for no benefit at this scale.  
**Tradeoff:** Vendor lock-in, per-transformation costs. Mitigated by storing original files — media can be migrated to S3 if costs become prohibitive.

---

*End of Architecture Document*