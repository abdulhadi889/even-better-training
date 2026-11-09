# Connect Evenbetters Academy to Supabase

## 1. Create a project

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Create a new project (prefer **EU** region for UK data)
3. Wait until the database is ready

## 2. Copy API keys

Project **Settings → API**:

- Project URL → `NEXT_PUBLIC_SUPABASE_URL`
- `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (server only)

## 3. Local env

Create `.env.local`:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## 4. Run the migration

In the Supabase dashboard: **SQL Editor → New query**, paste and run:

[`supabase/migrations/20261103100000_profiles_roles.sql`](../supabase/migrations/20261103100000_profiles_roles.sql)

Or with CLI (after `npx supabase login` + `npx supabase link`):

```bash
npx supabase db push
```

## 5. Auth URL config

In Supabase **Authentication → URL Configuration**:

- Site URL: `http://localhost:3000` (and later your Vercel URL)
- Redirect URLs include:
  - `http://localhost:3000/auth/callback`
  - `https://evenbetters-academy.vercel.app/auth/callback`

## 6. Vercel env

Add the same keys in Vercel → Project → Settings → Environment Variables, then redeploy.

## What this enables

- Register / login / password reset via Supabase Auth
- Automatic `profiles` row + `student` role on signup
- Session cookies via middleware
- Protected `/student`, `/instructor`, `/business`, `/admin` routes
