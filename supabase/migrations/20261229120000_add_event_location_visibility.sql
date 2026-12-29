begin;

alter table public.events
  add column show_location boolean not null default true;

commit;
