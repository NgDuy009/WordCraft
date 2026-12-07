-- WordCraft 6.1: run once on the EXISTING project, after schema.sql.
-- Add profile events only. No existing data, users, or learning history is deleted.
begin;
alter table public.wordcraft_events drop constraint if exists wordcraft_events_kind_check;
alter table public.wordcraft_events add constraint wordcraft_events_kind_check
 check (kind in ('settings','preferences','topic','word','delete_topic','delete_word','favorite','review','detail','baseline','lesson','profile'));
commit;
