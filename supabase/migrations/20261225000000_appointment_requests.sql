create table if not exists public.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  appointment_date date not null,
  start_time time without time zone not null,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'declined')),
  created_at timestamp with time zone not null default now(),
  check (
    start_time in (
      time '08:00', time '09:00', time '10:00',
      time '11:00', time '12:00', time '13:00',
      time '14:00', time '15:00', time '16:00'
    )
  ),
  check (extract(isodow from appointment_date) between 1 and 6)
);

create unique index if not exists appointment_requests_active_slot_unique
  on public.appointment_requests (appointment_date, start_time)
  where status in ('pending', 'confirmed');

alter table public.appointment_requests enable row level security;

revoke all on public.appointment_requests from public;
revoke all on public.appointment_requests from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.appointment_requests to anon, authenticated;
grant select, insert, update on public.appointment_requests to service_role;

drop policy if exists "Public can view active appointment slots"
  on public.appointment_requests;
create policy "Public can view active appointment slots"
  on public.appointment_requests
  for select
  to anon, authenticated
  using (
    status in ('pending', 'confirmed')
    and appointment_date >= timezone('America/Guayaquil', now())::date
  );

