-- Organisation workspaces for corporate seat and training allocation.

create table if not exists public.organisations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  package_id text not null check (package_id in ('single', 'bundle', 'corporate')),
  seat_limit integer not null default 25,
  course_slot_limit integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.organisation_members (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.organisations (id) on delete cascade,
  user_id uuid references public.profiles (id) on delete set null,
  full_name text not null,
  email text not null,
  job_role text not null default 'Carer',
  status text not null default 'invited' check (status in ('active', 'invited', 'paused')),
  created_at timestamptz not null default now(),
  unique (organisation_id, email)
);

create table if not exists public.organisation_assignments (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.organisations (id) on delete cascade,
  member_id uuid not null references public.organisation_members (id) on delete cascade,
  course_key text not null,
  course_title text not null,
  created_at timestamptz not null default now(),
  unique (member_id, course_key)
);

create table if not exists public.organisation_admins (
  organisation_id uuid not null references public.organisations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (organisation_id, user_id)
);

create index if not exists organisation_members_org_idx on public.organisation_members (organisation_id);
create index if not exists organisation_assignments_org_idx on public.organisation_assignments (organisation_id);
create index if not exists organisation_admins_user_idx on public.organisation_admins (user_id);

create or replace function public.is_org_admin(org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_staff()
      or exists (
        select 1
        from public.organisation_admins oa
        where oa.organisation_id = org_id
          and oa.user_id = auth.uid()
      );
$$;

alter table public.organisations enable row level security;
alter table public.organisation_members enable row level security;
alter table public.organisation_assignments enable row level security;
alter table public.organisation_admins enable row level security;

drop policy if exists "organisations_select" on public.organisations;
create policy "organisations_select"
on public.organisations
for select
to authenticated
using (public.is_org_admin(id) or public.is_staff());

drop policy if exists "organisations_insert" on public.organisations;
create policy "organisations_insert"
on public.organisations
for insert
to authenticated
with check (true);

drop policy if exists "organisations_update" on public.organisations;
create policy "organisations_update"
on public.organisations
for update
to authenticated
using (public.is_org_admin(id) or public.is_staff())
with check (public.is_org_admin(id) or public.is_staff());

drop policy if exists "organisation_members_select" on public.organisation_members;
create policy "organisation_members_select"
on public.organisation_members
for select
to authenticated
using (
  public.is_org_admin(organisation_id)
  or public.is_staff()
  or user_id = auth.uid()
  or lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
);

drop policy if exists "organisation_members_write" on public.organisation_members;
create policy "organisation_members_write"
on public.organisation_members
for all
to authenticated
using (public.is_org_admin(organisation_id) or public.is_staff())
with check (public.is_org_admin(organisation_id) or public.is_staff());

drop policy if exists "organisation_assignments_select" on public.organisation_assignments;
create policy "organisation_assignments_select"
on public.organisation_assignments
for select
to authenticated
using (
  public.is_org_admin(organisation_id)
  or public.is_staff()
  or exists (
    select 1 from public.organisation_members m
    where m.id = member_id
      and (m.user_id = auth.uid() or lower(m.email) = lower(coalesce(auth.jwt() ->> 'email', '')))
  )
);

drop policy if exists "organisation_assignments_write" on public.organisation_assignments;
create policy "organisation_assignments_write"
on public.organisation_assignments
for all
to authenticated
using (public.is_org_admin(organisation_id) or public.is_staff())
with check (public.is_org_admin(organisation_id) or public.is_staff());

drop policy if exists "organisation_admins_select" on public.organisation_admins;
create policy "organisation_admins_select"
on public.organisation_admins
for select
to authenticated
using (user_id = auth.uid() or public.is_staff());

drop policy if exists "organisation_admins_insert" on public.organisation_admins;
create policy "organisation_admins_insert"
on public.organisation_admins
for insert
to authenticated
with check (user_id = auth.uid() or public.is_staff());

grant select, insert, update on public.organisations to authenticated;
grant select, insert, update, delete on public.organisation_members to authenticated;
grant select, insert, update, delete on public.organisation_assignments to authenticated;
grant select, insert on public.organisation_admins to authenticated;
