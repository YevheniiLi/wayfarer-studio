create table if not exists public.trip_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  destination text not null check (destination ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(destination) <= 80),
  place text not null default '' check (place = '' or (place ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(place) <= 80)),
  depart_on date not null,
  travelers smallint not null check (travelers between 1 and 12),
  notes text not null default '' check (char_length(notes) <= 500),
  created_at timestamptz not null default now()
);
alter table public.trip_requests enable row level security;
revoke all on public.trip_requests from anon, authenticated;
grant select, insert, delete on public.trip_requests to authenticated;
drop policy if exists "read own requests" on public.trip_requests;
create policy "read own requests" on public.trip_requests for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "create own requests" on public.trip_requests;
create policy "create own requests" on public.trip_requests for insert to authenticated with check (
  (select auth.uid()) = user_id and depart_on >= (now() - interval '1 day')::date
);
drop policy if exists "delete own requests" on public.trip_requests;
create policy "delete own requests" on public.trip_requests for delete to authenticated using ((select auth.uid()) = user_id);
create index if not exists trip_requests_owner_idx on public.trip_requests (user_id, created_at desc);

create table if not exists public.destination_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  destination text not null check (destination ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(destination) <= 80),
  author text not null check (char_length(trim(author)) between 2 and 70),
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(trim(body)) between 20 and 700),
  created_at timestamptz not null default now(),
  unique (user_id, destination)
);
alter table public.destination_reviews enable row level security;
revoke all on public.destination_reviews from anon, authenticated;
grant select (id, destination, author, rating, body, created_at) on public.destination_reviews to anon, authenticated;
drop policy if exists "read published reviews" on public.destination_reviews;
create policy "read published reviews" on public.destination_reviews for select to anon, authenticated using (true);
drop policy if exists "write own review" on public.destination_reviews;
drop policy if exists "edit own review" on public.destination_reviews;
create index if not exists destination_reviews_recent_idx on public.destination_reviews (destination, created_at desc);

-- Only the public review fields above can be selected by API clients.
create or replace function public.save_destination_review(
  p_destination text,
  p_author text,
  p_rating smallint,
  p_body text
) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  member_id uuid := auth.uid();
begin
  if member_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  insert into public.destination_reviews (user_id, destination, author, rating, body)
  values (member_id, p_destination, trim(p_author), p_rating, trim(p_body))
  on conflict (user_id, destination) do update
  set author = excluded.author, rating = excluded.rating, body = excluded.body;
end;
$$;
revoke all on function public.save_destination_review(text, text, smallint, text) from public, anon;
grant execute on function public.save_destination_review(text, text, smallint, text) to authenticated;

create table if not exists public.studio_records (
 id uuid primary key, user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(), payload jsonb not null check (payload->>'kind' in ('flight','itinerary') and payload->>'id'=id::text)
);
alter table public.studio_records enable row level security;
drop policy if exists studio_records_owner on public.studio_records;
create policy studio_records_owner on public.studio_records for all to authenticated using(auth.uid()=user_id) with check(auth.uid()=user_id);
grant select,insert,update,delete on public.studio_records to authenticated;
