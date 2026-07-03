# VÉRDE Horology

Luxury watch brand frontend — React + Vite + Tailwind CSS.

## Quick Start

**Requirements:** Node.js 18+ and npm installed.

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## Current Pages

| Route | File | Description |
|-------|------|-------------|
| `/` | `src/pages/Landing.tsx` | Landing page with hero, counters, collection grid with filters |
| `/cart` | `src/pages/Cart.tsx` | Shopping cart |
| `/wishlist` | `src/pages/Wishlist.tsx` | Saved watches |
| `/admin` | `src/pages/AdminDashboard.tsx` | Admin panel (separate login) |
| `/privacy-policy` | `src/pages/PrivacyPolicy.tsx` | Privacy policy |
| `/terms-of-sale` | `src/pages/TermsOfSale.tsx` | Terms of sale |
| `/shipping-returns` | `src/pages/ShippingReturns.tsx` | Shipping & returns |

> Login/Register is a **modal popup** — no dedicated page. Triggered from navbar.

---

## Feature Map

### Authentication (`src/components/layout/LoginModal.tsx`)
- Login and Register in a modal popup
- Credentials stored in `localStorage` (temporary — replace with Supabase/Firebase)
- Google and Apple login buttons present (coming soon — Firebase)
- Logout clears user, cart, and wishlist from localStorage

### Navigation (`src/components/layout/Navigation.tsx`)
- Filter links: ALL / DRESS / SPORT / PERPETUAL / LIMITED / BESPOKE
- Each filter scrolls to collections section on landing page
- User icon → login modal (not logged in) or name initials + logout dropdown (logged in)
- Wishlist and cart icons → login modal if not logged in
- Badge counts only show when logged in

### Collections (`src/pages/Landing.tsx`)
- Watch grid with category filtering
- Filter state driven by URL `?filter=SPORT` query param
- Custom `filterchange` event for same-page navigation
- Data comes from `src/services/data.ts` (hardcoded — replace with Supabase)

### Watch Card (`src/components/common/WatchCard.tsx`)
- Grayscale → color on hover
- Click reveals action panel: Buy Now, Add to Cart, Wishlist
- All actions require login — shows toast if not logged in

### Cart (`src/pages/Cart.tsx`)
- Persisted to `localStorage` via `GlobalStateContext`
- "Continue Exploring" → landing page

### Wishlist (`src/pages/Wishlist.tsx`)
- Persisted to `localStorage` via `GlobalStateContext`
- "Add to Cart" moves item from wishlist to cart

### Global State (`src/context/GlobalStateContext.tsx`)
- Cart, wishlist, user persisted to `localStorage`
- Currency conversion via exchange rate API
- Keys: `verde_user`, `verde_cart`, `verde_wishlist`, `verde_registered_users`

### Admin Dashboard (`src/pages/AdminDashboard.tsx`)
- Separate login at `/admin`
- Hardcoded credentials: `admin@verde.com` / `admin1234` (replace with backend role)
- Tabs: Overview (stats), Watches (list), Users (registered)
- Add/Edit/Delete buttons → "Coming soon" toast (wire to Supabase)

### Search (`src/components/layout/SearchOverlay.tsx`)
- Dropdown search filtering watches from `data.ts`
- Frontend only — no backend needed unless catalogue grows large

### Animated Counters (`src/hooks/useAnimatedCounter.ts`)
- IntersectionObserver triggers count animation on scroll
- Replays every time section enters viewport

---

## Watch Data

All watch data is in `src/services/data.ts`. Watch IDs:

| ID | Name |
|----|------|
| `foret-perpetuelle` | Forêt Perpetuelle |
| `noir-classique` | Noir Classique |
| `alpine-sport` | Alpine Sport |
| `edition-1887` | Edition 1887 |
| `champagne-dress` | Champagne Dress |
| `bespoke-atelier` | Bespoke Atelier |

Images are in `public/images/` — replace with Supabase Storage URLs when backend is ready.

---

## Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS v4
- Wouter (routing)
- TanStack React Query
- Sonner (toasts)
- Lucide React

---

## Backend Integration Plan

### What needs a backend

| Feature | Current | After Backend |
|---------|---------|---------------|
| User auth | localStorage | Supabase Auth + Firebase (Google/Apple) |
| Watch data | `data.ts` hardcoded | Supabase `watches` table |
| Watch images | `public/images/` | Supabase Storage |
| Cart | localStorage | Supabase `carts` table per user |
| Wishlist | localStorage | Supabase `wishlists` table per user |
| Payments | Not implemented | Stripe |
| Admin CRUD | Read-only + toasts | Supabase RLS + admin role |
| Newsletter | Toast only | Email service (Resend / Mailchimp) |

### Where to connect in code

| File | What changes |
|------|-------------|
| `src/context/GlobalStateContext.tsx` | Replace localStorage reads/writes with Supabase API calls |
| `src/pages/Landing.tsx` | Replace `import { WATCHES }` with `useEffect` fetch from Supabase |
| `src/components/layout/LoginModal.tsx` | Replace localStorage auth with Supabase Auth + Firebase |
| `src/pages/AdminDashboard.tsx` | Replace hardcoded credentials with Supabase role check |
| `src/services/data.ts` | Can be deleted once Supabase is live |

---

## API Security Requirements

When building the backend, implement these security features:

### Authentication
- **JWT tokens** — issued on login, verified on every protected request
- **HTTP-only cookies** — store tokens in HTTP-only cookies, not localStorage, to prevent XSS
- **Token expiry** — access token: 15 minutes, refresh token: 7 days
- **Refresh token rotation** — issue new refresh token on every use
- **Secure flag** — cookies must have `Secure` and `SameSite=Strict` flags in production

### Session Management
- **Session invalidation on logout** — delete refresh token from database
- **Single session or multi-session** — decide if one device or multiple allowed
- **Idle timeout** — auto-logout after inactivity (e.g. 30 minutes)

### Rate Limiting
- **Login endpoint** — max 5 attempts per IP per 15 minutes, then lockout
- **Register endpoint** — max 3 accounts per IP per hour
- **API endpoints** — max 100 requests per IP per minute
- **Admin endpoints** — stricter limits, max 30 requests per minute

### Input Validation
- Validate all inputs server-side (email format, password strength, field lengths)
- Sanitize all inputs to prevent SQL injection and XSS
- Never trust client-side validation alone

### Role-Based Access Control (RBAC)
- Users have a `role` field: `customer` or `admin`
- Admin routes (`/admin`, watch CRUD, user management) only accessible with `admin` role
- Supabase Row Level Security (RLS) policies to enforce this at database level

### Stripe (Payments)
- Never process payments on the frontend
- Create payment intents server-side only
- Use Stripe webhooks to confirm payment success
- Store order only after webhook confirms payment

### General
- **HTTPS only** in production
- **CORS** — whitelist only your Vercel domain
- **Environment variables** — never expose API keys in frontend code
- **Error messages** — never expose stack traces or database errors to the client

---

## Admin Credentials (Temporary)

```
Email: admin@verde.com
Password: admin1234
```

> Replace with Supabase role-based auth before going to production.