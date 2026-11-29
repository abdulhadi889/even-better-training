# Even Better Training

**CPD-approved online training platform** for individuals, care providers, organisations, and partners — with learner portals, organisation workspaces, SCORM course delivery, progress tracking, and verifiable certificates.

### Live website

**[https://evenbettertraining.co.uk](https://evenbettertraining.co.uk)**

---

## Overview

Even Better Training is a modern Learning Management System (LMS) built for UK training delivery. It combines a marketing site, multi-portal authentication, course catalogue and player, payments, organisation seat management, and certificate verification in one product.

Trading as **Even Better Training** under **Even Better Services Ltd**.

## Features

- **Learner portal** — browse packages, take courses, track progress, download CPD certificates
- **Organisation portal** — free workspace provisioning, seat allocation, team training, and reporting
- **Trainer studio** — SCORM package upload and learner management
- **Admin console** — platform users, organisations, and operations
- **Course delivery** — SCORM-compatible player with access gating
- **Certificates** — branded completion certificates with public verification
- **Payments** — package checkout with bank-transfer review flow
- **Marketing site** — courses, pricing, corporate, and booking journeys

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) 16 (App Router) |
| UI | React 19, Tailwind CSS 4 |
| Auth & data | [Supabase](https://supabase.com/) (Auth, Postgres, RLS) |
| Forms / validation | React Hook Form, Zod |
| Motion / 3D | GSAP, Three.js |
| Hosting (live) | Vercel · Domain: `evenbettertraining.co.uk` |

## Project structure

```text
src/
  app/                 # App Router pages (marketing, learner, business, admin, API)
  components/          # UI — marketing, learning, business, dashboard, auth
  config/              # Brand, packages, colours, org plans
  features/            # Domain actions (auth, organisations, payments)
  lib/                 # Supabase, permissions, SCORM, portals
supabase/
  migrations/          # Database schema & RLS policies
public/                # Logos, static assets
```

## Getting started

### Prerequisites

- Node.js 20+
- A Supabase project
- Environment variables (see below)

### Setup

```bash
git clone https://github.com/abdulhadi889/even-better-training.git
cd even-better-training
npm install
cp .env.example .env.local   # if present — otherwise create .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment

Create `.env.local` with your Supabase and app secrets (never commit this file):

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
# plus any payment / app URLs used in your deployment
```

Apply SQL migrations from `supabase/migrations/` in your Supabase project before using organisations and related features.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Production build |
| `npm run start` | Run production server |
| `npm run lint` | ESLint |

## Portals

| Portal | Path |
| --- | --- |
| Learner | `/login` |
| Organisation | `/business/login` |
| Trainer | `/instructor/login` |
| Admin | `/admin/login` |

## Licence & credits

Private showcase project for **Even Better Training** / Even Better Services Ltd.

Built and maintained as a portfolio piece by [abdulhadi889](https://github.com/abdulhadi889).

---

**Live demo:** [evenbettertraining.co.uk](https://evenbettertraining.co.uk)
