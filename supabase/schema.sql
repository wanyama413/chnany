
begin;

-- Only public, editorial content belongs in these three tables.
create table if not exists public.articles (
 id text primary key check (id like '/blog/%'),
 payload jsonb not null check (jsonb_typeof(payload)='object' and payload->>'id'=id),
 title text generated always as (payload->>'name') stored
);
create table if not exists public.member_profiles (
 id text primary key check (id like '/member/%'),
 payload jsonb not null check (jsonb_typeof(payload)='object' and payload->>'id'=id),
 display_name text generated always as (payload->>'name') stored
);
create table if not exists public.site_collections (
 id text primary key,
 payload jsonb not null check (jsonb_typeof(payload)='array')
);
create table if not exists public.contact_messages (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 name text not null check (length(trim(name)) between 1 and 150),
 email text not null check (length(email) between 3 and 254),
 phone text check (length(phone)<=40),
 message text not null check (length(trim(message)) between 1 and 5000)
);
create table if not exists public.member_usernames (
 username text primary key check (username=lower(trim(username)) and length(username) between 1 and 100),
 user_id uuid unique not null references auth.users(id) on delete cascade
);

alter table public.articles enable row level security;
alter table public.member_profiles enable row level security;
alter table public.site_collections enable row level security;
alter table public.contact_messages enable row level security;
alter table public.member_usernames enable row level security;
revoke all on public.articles,public.member_profiles,public.site_collections,public.contact_messages,public.member_usernames from public,anon,authenticated;
grant select on public.articles,public.member_profiles,public.site_collections to anon,authenticated;
grant select,insert,update on public.articles,public.member_profiles,public.site_collections to service_role;
grant select,insert on public.contact_messages to service_role;
grant select on public.member_usernames to service_role;

drop policy if exists published_articles on public.articles;
create policy published_articles on public.articles for select to anon,authenticated using (true);
drop policy if exists published_profiles on public.member_profiles;
create policy published_profiles on public.member_profiles for select to anon,authenticated using (true);
drop policy if exists published_collections on public.site_collections;
create policy published_collections on public.site_collections for select to anon,authenticated using (true);

commit;

