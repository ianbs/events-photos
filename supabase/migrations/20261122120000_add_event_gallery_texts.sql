begin;

alter table public.events
  add column gallery_message text check (gallery_message is null or char_length(gallery_message) <= 1000),
  add column save_the_date_link_label text check (save_the_date_link_label is null or char_length(save_the_date_link_label) <= 200);

commit;
