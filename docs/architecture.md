# Evenbetters Academy – Architecture

## Overview

Evenbetters Academy is a UK-focused Learning Management System owned by **Even Better Services**. It is built as a **modular monolith** on Next.js App Router — one deployable application with clearly separated feature modules.

**Brand:** Evenbetters Academy — Learn Better. Grow Further.  
**Parent:** Even Better Services

## Interfaces

| Interface | Route group | Purpose |
|-----------|-------------|---------|
| Public website | `(marketing)` | Marketing, catalogue, pricing, legal |
| Auth | `(auth)` | Login, register, password reset |
| Student portal | `student/` | Learning, videos, certificates |
| Instructor portal | `instructor/` | Courses, students, assessments |
| Business portal | `business/` | Corporate training and reports |
| Admin portal | `admin/` | Full platform management |
| Certificate verify | `verify/` | Public certificate verification |

## Technology stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js (App Router) + TypeScript |
| UI | Tailwind CSS + shadcn/ui |
| Database / Auth / Storage | Supabase (PostgreSQL) |
| Payments | Stripe |
| Video | Mux (signed playback) |
| Email | Resend |
| Hosting | Vercel |
| Validation | Zod |
| Forms | React Hook Form |
| Analytics charts | Recharts |
| Testing | Vitest + Playwright |

## Module boundaries

```
src/features/
  authentication/   # sessions, roles, RBAC helpers
  learning/         # enrolments, progress, resume
  assessments/      # quizzes, grading rules
  subscriptions/    # entitlements, plan access
  corporate/        # organisations, assignments
  analytics/        # dashboard metrics, exports
```

Integration clients live under `src/lib/` (`supabase`, `stripe`, `video`, `email`, `permissions`). UI stays thin; business rules belong in features/lib.

## Data flow (high level)

1. Browser hits Next.js routes (Server Components by default).
2. Protected actions use server-side session + role checks.
3. Supabase RLS enforces row-level isolation; service role is server-only.
4. Stripe webhooks (verified signatures) grant entitlements — never trust browser redirects.
5. Mux signed tokens gate video playback for enrolled users only.

## Domain structure (planned)

- `evenbetters.co.uk` — public site
- `learn.evenbetters.co.uk` — student portal (optional subdomain routing later)
- `admin.evenbetters.co.uk` — admin
- `verify.evenbetters.co.uk` — certificate verification

Phase 1 uses path-based routing on a single app origin.

## Security principles

- RBAC with seven roles: Super Admin, Admin, Instructor, Student, Corporate Admin, Corporate Employee, Support Agent
- No secrets in client bundles
- Idempotent payment processing
- Audit logs for privileged actions
- UK GDPR-aware data minimisation from schema design onwards

## Phased delivery

See [roadmap.md](./roadmap.md). Do not implement all portals in one generation.
