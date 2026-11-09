# Evenbetters Academy – Deployment

## Target infrastructure

| Service | Platform |
|---------|----------|
| App (frontend + API routes) | Vercel |
| Database / Auth / Storage | Supabase |
| Video streaming | Mux |
| Payments | Stripe |
| Transactional email | Resend |
| Error monitoring | Sentry (Phase 10) |
| Product analytics | PostHog (Phase 10) |
| Domain | UK registrar → evenbetters.co.uk |

## Do not store training videos in

- Next.js / Vercel deployment bundles
- Supabase Postgres
- Public Supabase Storage buckets without signed access

Use Mux for encoding and tokenised playback.

## Environment

Copy `.env.example` to `.env.local`. Required keys are documented there.

## Suggested Vercel setup

1. Connect the Git repository
2. Set environment variables (Production + Preview)
3. Deploy from `main`
4. Map custom domains when ready

## Supabase

1. Create project (preferably EU region for UK data residency preference)
2. Apply migrations from `supabase/migrations/`
3. Configure Auth redirect URLs for local + production
4. Enable backups before production launch

## Stripe

1. UK account, GBP default
2. Configure products/prices (or sync from admin later)
3. Webhook endpoint → `/api/stripe/webhooks`
4. Test mode until Phase 10 payment hardening

## Launch checklist (Phase 10)

- Security review of RLS and webhook handlers
- Accessibility pass (WCAG 2.2 AA target)
- Legal review of Terms, Privacy, Refund, checkout copy
- VAT configuration reviewed by a UK tax professional
- Backup and restore drill
