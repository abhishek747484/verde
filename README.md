# VÉRDE Horology

Luxury watch brand frontend — React + Vite + Tailwind CSS v4.

## Quick Start

**Requirements:** Node.js 18+ and npm/pnpm installed.

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open http://localhost:5173 in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server at http://localhost:5173 |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |

## Pages

- `/` — Landing (with intro splash animation)
- `/collections` — Watch collection with filters
- `/product/:id` — Product detail (e.g. `/product/foret-perpetuelle`)
- `/heritage` — Brand heritage
- `/craftsmanship` — Craftsmanship story
- `/limited-editions` — Limited editions
- `/bespoke` — Bespoke programme
- `/boutiques` — 8 worldwide boutiques
- `/login` / `/register` — Authentication
- `/cart` — Shopping cart
- `/wishlist` — Saved pieces
- `/checkout` — Checkout flow
- `/order-confirmation` — Order success
- `/dashboard` — Customer account
- `/order-tracking` — Track orders
- `/faq`, `/contact`, `/press`, `/about`, `/sustainability`
- `/care-guide`, `/private-viewing`
- `/privacy-policy`, `/terms-of-sale`, `/shipping-returns`

## Watch IDs

Use these slugs for product URLs:
- `foret-perpetuelle`
- `noir-classique`
- `alpine-sport`
- `edition-1887`
- `champagne-dress`
- `bespoke-atelier`

## Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Wouter (routing)
- Framer Motion (animations)
- TanStack React Query
- Radix UI + shadcn/ui components
- Sonner (toasts)
- Lucide React + React Icons
