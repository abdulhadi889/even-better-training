# Evenbetters Academy – API Plan

API routes live under `src/app/api/`. Prefer Server Actions for form mutations where appropriate; use Route Handlers for webhooks and signed media.

## Planned route groups

### `/api/stripe`

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/stripe/checkout` | POST | Create Checkout Session (course or subscription) |
| `/api/stripe/portal` | POST | Customer billing portal session |
| `/api/stripe/webhooks` | POST | Stripe webhook receiver (signature verified) |

### `/api/webhooks`

Reserved for additional providers (Mux webhooks, Resend, etc.).

### `/api/certificates`

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/certificates/[id]/pdf` | GET | Download PDF (auth + ownership check) |
| `/api/certificates/verify` | GET | Lookup by certificate ID (public) |

### `/api/video`

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/video/playback-token` | POST | Issue short-lived Mux playback token for an enrolled lesson |

## Contracts (conventions)

- Request bodies validated with Zod
- Errors return `{ error: string, code?: string }`
- Webhooks must be idempotent (store event IDs)
- Never grant course access from a client-side success redirect alone

## Phase 1 status

No live API handlers yet. Folder stubs prepared for later phases.
