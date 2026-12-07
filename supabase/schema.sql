-- Execute once in the SQL editor of your WordCraft Supabase project.
begin;
create table if not exists public.wordcraft_events (
 user_id uuid not null references auth.users(id) on delete cascade,
 event_id text not null check (length(event_id) between 1 and 120),
 seq bigint generated always as identity,
 kind text not null check (kind in ('settings','preferences','topic','word','delete_topic','delete_word','favorite','review','detail','baseline','lesson','profile')),
 payload jsonb not null check (jsonb_typeof(payload)='object' and octet_length(payload::text)<=65536),
 primary key(user_id,event_id), unique(seq)
);
create index if not exists wordcraft_events_user_seq on public.wordcraft_events(user_id,seq);
alter table public.wordcraft_events enable row level security;
revoke all on public.wordcraft_events from public, anon, authenticated;
grant select on public.wordcraft_events to authenticated;
drop policy if exists wordcraft_read_own on public.wordcraft_events;
create policy wordcraft_read_own on public.wordcraft_events for select to authenticated using ((select auth.uid())=user_id);
-- Only this function writes. Per-account transaction lock prevents cursor gaps caused by concurrent commits.
create or replace function public.wordcraft_push(p_events jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); e jsonb;
begin
 if uid is null then raise exception 'Authentication required' using errcode='42501'; end if;
 if jsonb_typeof(p_events) is distinct from 'array' or jsonb_array_length(p_events)>100 or octet_length(p_events::text)>1048576 then raise exception 'Invalid batch'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(uid::text, 751));
 for e in select value from jsonb_array_elements(p_events) loop
  insert into public.wordcraft_events(user_id,event_id,kind,payload) values(uid,e->>'event_id',e->>'kind',e->'payload') on conflict(user_id,event_id) do nothing;
 end loop;
end; $$;
revoke all on function public.wordcraft_push(jsonb) from public,anon,authenticated;
grant execute on function public.wordcraft_push(jsonb) to authenticated;
commit;
