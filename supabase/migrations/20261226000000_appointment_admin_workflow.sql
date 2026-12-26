alter table public.appointment_requests
  add column if not exists patient_name text;

alter table public.appointment_requests
  drop constraint if exists appointment_requests_patient_name_length;

alter table public.appointment_requests
  add constraint appointment_requests_patient_name_length
  check (
    patient_name is null
    or char_length(btrim(patient_name)) between 2 and 80
  );

drop policy if exists "Public can view active appointment slots"
  on public.appointment_requests;

revoke all on public.appointment_requests from public;
revoke all on public.appointment_requests from anon, authenticated;
grant select, insert, update on public.appointment_requests to service_role;
