# FITBEGIN — Modern Fitness Club Website

A responsive, modern fitness club landing page built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

## Project Overview

FITBEGIN is a full-featured fitness club homepage designed to showcase gym facilities, training programs, certified coaches, member testimonials, and fitness blog articles. It includes interactive membership inquiry modals, service detail previews, and a newsletter signup form.

### Implemented Sections
1. **Header / Navbar** — Sticky dark navigation bar with `FITBEGIN` branding, section links (`Home`, `About`, `Blog`, `Services`, `Trainers`), mobile drawer, and `BESPOKE CALL` CTA.
2. **Hero Section** — Gradient backdrop with watermark typography, outlined display heading, key statistics (`500+ Members`, `50+ Trainers`), purple shield graphic, transparent athlete cutout, and `100% Guaranteed` badge.
3. **Top Facilities** — Staggered 3×2 grid of 6 facility cards (`1 - 1 Trainer`, `Nutrition Plan`, `Exclusive Instruments`, `Shower Facility`, `Personal Locker`, `Fitness Community`) with tilted pastel icon badges and watermark icons.
4. **About Company** — Lavender showcase card with `About Company` badge, `Growth` and `Revenue` highlight cards, `Learn More` CTA, and overlapping studio workout photography.
5. **Services** — 4 pastel-themed service cards (`Fitness Training`, `Smart Watch`, `Group Fitness Classes`, `Nutrition Guidance`) with arched top imagery and interactive modals.
6. **Promotional Banner** — Dark midnight-blue community banner with 2×2 gym photo collage and floating member/trainer stat badges (`850+ Members`, `45+ Expert Trainers`).
7. **Our Trainers** — 2×2 grid of arched trainer portraits with overlapping purple-indigo nameplates.
8. **Testimonials** — 3 pastel gradient member review cards with avatars, quotes, and 5-star ratings.
9. **Blog** — Bento grid featuring a full-width featured guide, running tips card, sports motivation card, yoga/pilates card, and interactive fitness topic pills.
10. **Footer** — Dark footer with brand info, contact box, social links, quick navigation, and interactive newsletter subscription form.

---

## Technology Used

- **Framework**: Next.js `16.5.3` (App Router, Turbopack)
- **UI Library**: React `19.3.1`
- **Language**: TypeScript `^5`
- **Styling**: Tailwind CSS `4.3.3`
- **Icons**: Lucide React (`lucide-react`)

---

## Dependencies

### Production Dependencies
- `next` (`16.5.3`)
- `react` (`19.3.1`)
- `react-dom` (`19.3.1`)
- `lucide-react`

### Development Dependencies
- `typescript` (`^5`)
- `tailwindcss` (`4.3.3`)
- `@tailwindcss/turbopack` (`4.3.3`)
- `eslint` (`^10`)
- `eslint-config-next` (`16.5.3`)
- `@types/node`, `@types/react`, `@types/react-dom`

---

## Installation Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/chaaru-16/FITBEGIN.git
   cd FITBEGIN
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (optional)
   ```bash
   cp .env.example .env.local
   ```

---

## Environment Configuration Details

The application is statically pre-rendered and works out of the box without mandatory secrets. Optional variables can be configured in `.env.local` (see `.env.example`):

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | `http://localhost:3000` | Public base URL used for canonical links or deployment metadata |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | `hello@fitbegin.com` | Contact email displayed in footer/inquiries |

---

## Development & Build Commands

- **Start development server**
  ```bash
  npm run dev
  ```
  Opens at `http://localhost:3000`.

- **Build for production**
  ```bash
  npm run build
  ```

- **Start production server**
  ```bash
  npm run start
  ```

- **Run linter**
  ```bash
  npm run lint
  ```

---

## Deployment Instructions

### Option 1: Deploy to Vercel (Recommended)
1. Push your code to `https://github.com/chaaru-16/FITBEGIN.git`.
2. Go to [vercel.com/new](https://vercel.com/new) and import the `chaaru-16/FITBEGIN` repository.
3. Keep the default **Next.js** framework preset (`npm run build` / `.next` output).
4. Click **Deploy** to receive your live production URL.

### Option 2: Self-Hosted Node.js
```bash
npm install
npm run build
npm run start
```

---

## Brief API & Interactive Endpoints Documentation

This frontend application is currently **100% static/client-driven** with no external backend database required:

- **Membership / Bespoke Call Modal (`src/components/JoinModal.tsx`)**:
  - **Trigger**: `BESPOKE CALL` button in Navbar, `Explore More` in Promo Banner, Service cards, or Blog cards.
  - **Fields**: `name` (string), `email` (string), `goal` (enum: `Strength & Muscle`, `Cardio & Endurance`, `Yoga & Mobility`, `Nutrition & Weight Loss`).
  - **Behavior**: Validates required fields client-side and displays an instant confirmation state. To persist submissions, connect `handleSubmit` to a Next.js Route Handler (`POST /api/membership`).
- **Newsletter Form (`src/components/Footer.tsx`)**:
  - **Fields**: `email` (string).
  - **Behavior**: Validates email format and transitions button state to `Joined`. To persist subscribers, connect `handleSubscribe` to `POST /api/newsletter`.

---

## Assumptions

- All photography assets are stored locally in `public/images/` (`20` verified `.jpg`/`.png` files) so the site renders reliably offline and in production without external CDN failures.
- Typography uses a clean system/geometric sans-serif stack in `src/app/globals.css` so builds succeed even in offline environments without Google Fonts network access.

---

## Known Limitations

- Form submissions (`BESPOKE CALL` modal and Footer newsletter) currently handle state client-side without a connected backend database or email provider.
- Service cards and blog cards open a contextual inquiry modal rather than dedicated multi-page routes (`/services/[slug]`, `/blog/[slug]`).
