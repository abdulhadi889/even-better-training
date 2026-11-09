# Evenbetters Academy

UK online training and Learning Management System by **Even Better Services**.

**Evenbetters Academy — Learn Better. Grow Further.**  
Powered by Even Better Services.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (PostgreSQL, Auth, Storage) — wired from Phase 2
- Stripe, Mux, Resend — later phases

## Getting started

```bash
npm install
cp .env.example .env.local
# Fill Supabase keys — see docs/supabase-setup.md
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase

Phase 2 auth is wired. Follow [docs/supabase-setup.md](docs/supabase-setup.md) to:

1. Create a Supabase project
2. Add keys to `.env.local`
3. Run the profiles/roles migration
4. Configure Auth redirect URLs

## Status

**Phase 1 complete** — public website, branding, catalogue UI  
**Phase 2 in progress** — Supabase clients, middleware, login/register/reset, profiles + roles migration

Still ahead: course CMS, Mux, Stripe, assessments, corporate/admin portals

See [docs/roadmap.md](docs/roadmap.md).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |

## Documentation

- [Architecture](docs/architecture.md)
- [Database plan](docs/database.md)
- [API plan](docs/api.md)
- [Deployment](docs/deployment.md)
- [Roadmap](docs/roadmap.md)
