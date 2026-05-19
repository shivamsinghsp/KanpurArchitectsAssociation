# Kanpur Architects: Legacy HTML to Next.js Migration Guide (Sprints 1-6)

This document serves as the master guide for converting the legacy monolithic `index.html` into the enterprise-grade Next.js 15 architecture.

## Overview of Legacy Mapping
The original `index.html` used vanilla CSS (`.hero`, `#mainNav`, `.glass-panel`) and display toggling (`.page`) to handle navigation. The new architecture breaks this down into React Server Components, reusable ShadCN UI elements, and App Router navigation.

---

## Sprint 1: Foundation & Theming (COMPLETED)
**Goal:** Establish the baseline Next.js environment, database connections, and global styles mimicking the legacy CSS.

1. **Next.js Initialization**: Setup App Router, Tailwind CSS v4, and ShadCN.
2. **CSS Variables Migration**: 
   - Extract `:root` variables from `index.html` (e.g., `--charcoal`, `--lime`).
   - Map them to Tailwind's `@theme inline` in `globals.css` so classes like `bg-charcoal` and `text-lime` work universally.
3. **Typography**: Replace `<link href="...fonts...">` with `next/font/google` in `layout.tsx` (Poppins, Bruno Ace SC, Cormorant Garamond).
4. **Database Models**: Create Mongoose schemas (User, Architect, Event, OTPSession).
5. **Authentication Backend**: Scaffold `/api/auth/send-otp` and `/api/auth/verify-otp` using edge-compatible JWTs.

---

## Sprint 2: Admin Panel Core & Architect CRUD (COMPLETED)
**Goal:** Build the secure backend interface to manage the platform's core entity (Architects).

1. **Admin Layout (`/admin/layout.tsx`)**: 
   - A dedicated sidebar navigation layout protecting administrative routes.
2. **Dashboard (`/admin/page.tsx`)**: 
   - Statistical overview replacing static data with dynamic counts.
3. **DataTable Component**: 
   - Integrate `@tanstack/react-table` for powerful sorting/filtering of architects.
4. **Architect Forms & APIs**:
   - `ArchitectForm.tsx` (using `react-hook-form` + `zod`).
   - `/api/architects` route handlers for GET, POST, PATCH, and soft DELETE.
   - Implement slug generation for architect profile URLs.

---

## Sprint 3: Public Frontend Layout & Home (COMPLETED)
**Goal:** Convert the public-facing sections of `index.html` into modular Next.js components.

1. **Public Layout (`Header.tsx` & `Footer.tsx`)**:
   - Translate the legacy `#mainNav` into a floating, glassmorphism `Header` tracking scroll state.
   - Convert the legacy footer into a modular `Footer` component.
2. **Hero Section (`HeroSection.tsx`)**:
   - Migrate the `.hero` class and background images.
   - Implement `framer-motion` to recreate the interactive background grid and glow effects from the legacy JS.
3. **Architect Directory (`/architects/page.tsx`)**:
   - Convert the legacy architect list into a dynamic grid with functional search and filtering.
4. **Architect Profile (`/architects/[slug]/page.tsx`)**:
   - Create a dynamic route to render individual architect portfolios.

---

## Sprint 4: Events, Advertising & CMS Data Binding (UPCOMING)
**Goal:** Move away from hardcoded content in `index.html` and wire up dynamic data.

1. **Events System**:
   - Build `/events` listing page (converting legacy event markup).
   - Build `/events/[slug]` details page.
   - Admin CRUD for Events (`/admin/events`).
2. **Advertising Module**:
   - Create the `AdBanner` component.
   - Build the Ad management interface in the Admin panel.
   - Inject the `AdBanner` into strategic locations (e.g., between Architect directory rows).
3. **CMS Integration**:
   - Build the `CMSPage` Mongoose model.
   - Create `/admin/cms` to allow admins to edit text for the "About Us" and "Membership" sections.
   - Update the public pages to fetch (`GET`) this content dynamically from the DB instead of rendering static HTML.

---

## Sprint 5: User Dashboard & Membership Flows
**Goal:** Allow users to log in, save architects, and upgrade memberships.

1. **Client-Side Auth State**:
   - Create an `AuthProvider` context to track logged-in users via the JWT.
2. **User Dashboard (`/dashboard`)**:
   - Build a private route for standard users to view saved architects and RSVP'd events.
3. **Membership Tier UI**:
   - Convert the legacy membership pricing tables into React components.
4. **Payment Gateway Integration (Mock/Stub)**:
   - Scaffold the API routes for initiating Razorpay/Stripe checkout sessions for premium architect memberships.

---

## Sprint 6: SEO, Performance Hardening & Launch
**Goal:** Finalize the migration with production-ready optimizations.

1. **Dynamic Metadata**:
   - Implement Next.js `generateMetadata()` on all public routes (Home, Architect Profile, Events) for optimal SEO.
2. **Image Optimization**:
   - Replace standard `<img>` tags from the legacy HTML with `next/image` for automatic WebP conversion and lazy loading.
3. **Media Uploads Integration**:
   - Fully wire up the Admin forms to push images to Cloudinary.
4. **Error Boundaries & Loaders**:
   - Add `loading.tsx` and `error.tsx` files to gracefully handle server delays and API failures.
5. **Final QA & Deployment**:
   - Run `next build` to ensure 0 errors.
   - Deploy to Vercel/Railway and attach custom domain.
