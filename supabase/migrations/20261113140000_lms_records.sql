-- Enquiries, learner progress, and verifiable completion certificates.

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'contact',
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;

drop policy if exists "enquiries_insert" on public.enquiries;
create policy "enquiries_insert"
on public.enquiries
for insert
to anon, authenticated
with check (
  kind in ('contact', 'trainer', 'newsletter')
  and char_length(name) between 2 and 120
  and char_length(email) between 5 and 200
  and char_length(subject) between 2 and 160
  and char_length(message) between 2 and 8000
);

drop policy if exists "enquiries_select" on public.enquiries;
create policy "enquiries_select"
on public.enquiries
for select
to authenticated
using (public.can_manage_scorm());

grant insert on public.enquiries to anon, authenticated;
grant select on public.enquiries to authenticated;

create table if not exists public.learner_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_key text not null,
  course_title text not null,
  progress integer not null default 0 check (progress between 0 and 100),
  completed_at timestamptz,
  primary key (user_id, course_key)
);

alter table public.learner_progress enable row level security;

drop policy if exists "learner_progress_select" on public.learner_progress;
create policy "learner_progress_select"
on public.learner_progress
for select
to authenticated
using (user_id = auth.uid() or public.can_manage_scorm());

drop policy if exists "learner_progress_insert" on public.learner_progress;
create policy "learner_progress_insert"
on public.learner_progress
for insert
to authenticated
with check (user_id = auth.uid());

drop policy if exists "learner_progress_update" on public.learner_progress;
create policy "learner_progress_update"
on public.learner_progress
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

grant select, insert, update on public.learner_progress to authenticated;

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  user_id uuid not null references auth.users (id) on delete cascade,
  learner_name text not null,
  course_key text not null,
  course_title text not null,
  issued_at timestamptz not null default now(),
  unique (user_id, course_key)
);

alter table public.certificates enable row level security;

drop policy if exists "certificates_select" on public.certificates;
create policy "certificates_select"
on public.certificates
for select
to anon, authenticated
using (true);

drop policy if exists "certificates_insert" on public.certificates;
create policy "certificates_insert"
on public.certificates
for insert
to authenticated
with check (user_id = auth.uid());

grant select on public.certificates to anon, authenticated;
grant insert on public.certificates to authenticated;

drop policy if exists "scorm_packages_select_learners" on public.scorm_packages;
create policy "scorm_packages_select_learners"
on public.scorm_packages
for select
to authenticated
using (true);

drop policy if exists "scorm_objects_select_learners" on storage.objects;
create policy "scorm_objects_select_learners"
on storage.objects
for select
to authenticated
using (bucket_id = 'scorm');
