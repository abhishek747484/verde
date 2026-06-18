# Verde Horology — Customer Dashboard Setup

## Prerequisites
- Node.js 18+ installed
- npm or yarn

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

The app will open at **http://localhost:5173**

---

## Access the Customer Dashboard

Navigate to: **http://localhost:5173/customer-dashboard**

> You must be logged in first. To log in:
> 1. Go to http://localhost:5173/login
> 2. Enter any name and email (e.g. `test@verde.com`)
> 3. Enter any password (6+ chars)
> 4. Click **Sign In**
> 5. Then navigate to `/customer-dashboard`

---

## Dashboard Sections

| Section     | What it shows |
|-------------|---------------|
| **Overview**   | Welcome, tier badge, stats, loyalty progress, recent orders, director card |
| **Orders**     | Full order history with status badges, delivery progress bars, filter tabs |
| **Wishlist**   | Saved watches grid with remove & enquire actions |
| **Analytics**  | Spending chart, collection value history, category pie chart |
| **Concierge**  | Appointment booking form, upcoming appointments, watch care schedule |
| **Settings**   | Profile, saved addresses, payment methods, notification preferences |

---

## What Was Added

### New file
- `src/pages/CustomerDashboard.tsx` — the full dashboard page

### Modified file
- `src/App.tsx` — added route `/customer-dashboard`

No other files were changed. All existing pages continue to work.

---

## Tech Stack
- React 18 + TypeScript
- Wouter (routing)
- Tailwind CSS v4
- Recharts (charts)
- Lucide React (icons)
- Sonner (toasts)
