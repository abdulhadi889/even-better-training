create table if not exists public.payment_proofs (
  id uuid primary key default gen_random_uuid(),
  payer_name text not null,
  email text not null,
  package_id text not null,
  package_name text not null,
  amount_label text not null,
  reference text not null,
  note text,
  screenshot text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

alter table public.payment_proofs enable row level security;

drop policy if exists "payment_proofs_insert" on public.payment_proofs;
create policy "payment_proofs_insert"
on public.payment_proofs
for insert
to anon, authenticated
with check (
  status = 'pending'
  and char_length(payer_name) between 2 and 120
  and char_length(email) between 5 and 200
  and char_length(reference) between 2 and 160
  and char_length(coalesce(screenshot, '')) < 1800000
);

drop policy if exists "payment_proofs_select" on public.payment_proofs;
create policy "payment_proofs_select"
on public.payment_proofs
for select
to authenticated
using (
  public.can_manage_scorm()
  or lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
);

drop policy if exists "payment_proofs_update" on public.payment_proofs;
create policy "payment_proofs_update"
on public.payment_proofs
for update
to authenticated
using (public.can_manage_scorm())
with check (public.can_manage_scorm());

grant insert on public.payment_proofs to anon, authenticated;
grant select, update on public.payment_proofs to authenticated;
