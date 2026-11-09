# Fix “Invalid login credentials”

Supabase **is connected**. This error means the user does not exist yet, the password is wrong, or the email is **not confirmed**.

## Important findings for this project

1. Emails ending in `.co.uk` may be rejected (`Email address is invalid`).
2. Use `.com` demo emails instead.
3. Email confirmation is currently **ON**, so new signups cannot log in until confirmed.

## Fastest fix (Dashboard — no secret key)

### A. Disable email confirmation (testing)

1. Open [Auth settings](https://supabase.com/dashboard/project/ssafxqvriojlkumhmqgt/auth/providers)
2. Email provider → turn **Confirm email** OFF → Save

### B. Run schema migration

SQL Editor → run file:
`supabase/migrations/20261103100000_profiles_roles.sql`

### C. Create users

Authentication → Users → **Add user** (Auto Confirm User = ON):

| Role | Email | Password |
|------|-------|----------|
| Student | `student@evenbetters.com` | `Student123!` |
| Trainer | `trainer@evenbetters.com` | `Trainer123!` |
| Admin | `admin@evenbetters.com` | `Admin123!` |

### D. Assign roles

```sql
insert into public.profiles (id, email, full_name)
select id, email, coalesce(raw_user_meta_data->>'full_name', '')
from auth.users
on conflict (id) do nothing;

insert into public.user_roles (user_id, role_id)
select p.id, r.id
from public.profiles p
join public.roles r on r.name = 'student'
where p.email = 'student@evenbetters.com'
on conflict do nothing;

insert into public.user_roles (user_id, role_id)
select p.id, r.id
from public.profiles p
join public.roles r on r.name = 'instructor'
where p.email = 'trainer@evenbetters.com'
on conflict do nothing;

insert into public.user_roles (user_id, role_id)
select p.id, r.id
from public.profiles p
join public.roles r on r.name in ('admin', 'super_admin')
where p.email = 'admin@evenbetters.com'
on conflict do nothing;
```

### E. Log in

- Student: `/login` → `student@evenbetters.com` / `Student123!`
- Trainer: `/instructor/login` → `trainer@evenbetters.com` / `Trainer123!`
- Admin: `/admin/login` → `admin@evenbetters.com` / `Admin123!`

## Or paste your secret key

From API Keys → copy `sb_secret_...` into `.env.local`:

```env
SUPABASE_SERVICE_ROLE_KEY=sb_secret_...
```

Then:

```bash
# after migration is applied
npm run seed:accounts
```
