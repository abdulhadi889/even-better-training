-- Course files live in Supabase: metadata in public.scorm_packages,
-- the zip itself in the private storage bucket "scorm".

create or replace function public.can_manage_scorm()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (auth.jwt() -> 'user_metadata' -> 'app_roles') @> '["admin"]'::jsonb
    or (auth.jwt() -> 'user_metadata' -> 'app_roles') @> '["super_admin"]'::jsonb
    or (auth.jwt() -> 'user_metadata' -> 'app_roles') @> '["instructor"]'::jsonb,
    false
  );
$$;

revoke all on function public.can_manage_scorm() from public;
grant execute on function public.can_manage_scorm() to authenticated;

create table if not exists public.scorm_packages (
  id uuid primary key,
  title text not null,
  description text not null default '',
  scorm_version text not null default '1.2',
  launch_href text not null default '',
  lessons jsonb not null default '[]'::jsonb,
  file_name text not null,
  storage_path text not null unique,
  size_bytes bigint not null,
  uploaded_by uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists scorm_packages_created_at_idx
  on public.scorm_packages (created_at desc);

alter table public.scorm_packages enable row level security;

drop policy if exists "scorm_packages_select" on public.scorm_packages;
create policy "scorm_packages_select"
on public.scorm_packages
for select
to authenticated
using (public.can_manage_scorm());

drop policy if exists "scorm_packages_insert" on public.scorm_packages;
create policy "scorm_packages_insert"
on public.scorm_packages
for insert
to authenticated
with check (public.can_manage_scorm() and uploaded_by = auth.uid());

drop policy if exists "scorm_packages_delete" on public.scorm_packages;
create policy "scorm_packages_delete"
on public.scorm_packages
for delete
to authenticated
using (public.can_manage_scorm());

grant select, insert, delete on public.scorm_packages to authenticated;

insert into storage.buckets (id, name, public, file_size_limit)
values ('scorm', 'scorm', false, 83886080)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit;

drop policy if exists "scorm_objects_select" on storage.objects;
create policy "scorm_objects_select"
on storage.objects
for select
to authenticated
using (bucket_id = 'scorm' and public.can_manage_scorm());

drop policy if exists "scorm_objects_insert" on storage.objects;
create policy "scorm_objects_insert"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'scorm' and public.can_manage_scorm());

drop policy if exists "scorm_objects_delete" on storage.objects;
create policy "scorm_objects_delete"
on storage.objects
for delete
to authenticated
using (bucket_id = 'scorm' and public.can_manage_scorm());
