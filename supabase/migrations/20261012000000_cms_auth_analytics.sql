-- =========================================================================
-- MASHARIKI LIFE: CMS tables, admin allow-list, form records, site analytics
-- Apply with:  supabase db push
-- Column names are quoted camelCase on purpose: they match the app's objects.
-- =========================================================================

-- 1. Admin allow-list. Only confirmed Supabase Auth users whose email is listed
--    here can edit content, even if public sign-ups are left on by mistake.
create table if not exists public.cms_admins (
  email text primary key,
  added_at timestamptz not null default now()
);
alter table public.cms_admins enable row level security;

create or replace function public.is_cms_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from auth.users u
    join public.cms_admins a on lower(a.email) = lower(u.email)
    where u.id = auth.uid()
      and u.email_confirmed_at is not null
  );
$$;

-- Add or remove admins here (or later in the Supabase table editor).
insert into public.cms_admins (email) values
  ('hervekwizera001@gmail.com')
on conflict (email) do nothing;

-- 2. Content tables
create table if not exists public.cms_news (
  id text primary key,
  slug text not null,
  title text not null,
  "titleZh" text,
  category text not null,
  "categoryZh" text,
  date text not null,
  author text,
  excerpt text,
  "excerptZh" text,
  content text,
  "contentZh" text,
  image text,
  published boolean not null default true,
  "createdAt" timestamptz not null default now()
);

create table if not exists public.cms_careers (
  id text primary key,
  slug text not null,
  title text not null,
  "titleZh" text,
  department text,
  "departmentZh" text,
  location text,
  "locationZh" text,
  type text,
  experience text,
  description text,
  "descriptionZh" text,
  responsibilities jsonb not null default '[]'::jsonb,
  requirements jsonb not null default '[]'::jsonb,
  published boolean not null default true,
  "createdAt" timestamptz not null default now()
);

create table if not exists public.cms_products (
  id text primary key,
  name text not null,
  "nameZh" text,
  category text,
  "categoryZh" text,
  "categoryKey" text,
  modes jsonb not null default '["buy"]'::jsonb,
  image text,
  gallery jsonb,
  tagline text,
  "taglineZh" text,
  description text,
  "descriptionZh" text,
  badge text,
  "badgeZh" text,
  specs jsonb not null default '[]'::jsonb,
  features jsonb not null default '[]'::jsonb,
  "featuresZh" jsonb,
  published boolean not null default true,
  "createdAt" timestamptz not null default now()
);

create table if not exists public.cms_subscribers (
  id text primary key,
  email text unique not null,
  name text,
  status text not null default 'active' check (status in ('active', 'unsubscribed')),
  "subscribedAt" timestamptz not null default now()
);

create table if not exists public.cms_email_logs (
  id text primary key,
  subject text not null,
  preview text,
  "triggerType" text not null,
  "recipientCount" integer not null default 0,
  recipients jsonb not null default '[]'::jsonb,
  status text not null check (status in ('sent', 'logged', 'failed')),
  error text,
  "sentAt" timestamptz not null default now()
);

-- Public site settings (hero slides, showroom address). Never store secrets here.
create table if not exists public.cms_settings (
  id text primary key,
  settings jsonb not null,
  "updatedAt" timestamptz not null default now()
);

-- 3. Backup record of every contact message and job application.
--    Written only by the website server (service role); files are emailed, not stored.
create table if not exists public.form_submissions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('contact', 'application')),
  name text,
  email text,
  phone text,
  company text,
  subject text,
  message text,
  attachments jsonb not null default '[]'::jsonb,
  emailed boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Anonymous visit statistics. No names, emails or IP addresses.
create table if not exists public.site_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  event text not null check (event in ('page_view', 'product_view', 'whatsapp_click', 'form_submit')),
  path text check (char_length(path) <= 300),
  label text check (char_length(label) <= 200),
  session_id text check (char_length(session_id) <= 64),
  referrer text check (char_length(referrer) <= 300),
  lang text check (char_length(lang) <= 10)
);
create index if not exists site_events_created_at_idx on public.site_events (created_at desc);
create index if not exists site_events_event_idx on public.site_events (event, created_at desc);

-- 5. Row Level Security
alter table public.cms_news enable row level security;
alter table public.cms_careers enable row level security;
alter table public.cms_products enable row level security;
alter table public.cms_subscribers enable row level security;
alter table public.cms_email_logs enable row level security;
alter table public.cms_settings enable row level security;
alter table public.form_submissions enable row level security;
alter table public.site_events enable row level security;

grant select on public.cms_news, public.cms_careers, public.cms_products, public.cms_settings to anon, authenticated;
grant insert on public.cms_subscribers, public.site_events to anon, authenticated;
grant all on public.cms_news, public.cms_careers, public.cms_products, public.cms_subscribers,
  public.cms_email_logs, public.cms_settings, public.cms_admins, public.form_submissions,
  public.site_events to authenticated;

-- Visitors: read published content, subscribe, and add anonymous visit events.
drop policy if exists "Public can view published news" on public.cms_news;
create policy "Public can view published news" on public.cms_news
  for select using (published = true);

drop policy if exists "Public can view published careers" on public.cms_careers;
create policy "Public can view published careers" on public.cms_careers
  for select using (published = true);

drop policy if exists "Public can view published products" on public.cms_products;
create policy "Public can view published products" on public.cms_products
  for select using (published = true);

drop policy if exists "Public can view site settings" on public.cms_settings;
create policy "Public can view site settings" on public.cms_settings
  for select using (true);

drop policy if exists "Public can insert subscribers" on public.cms_subscribers;
create policy "Public can insert subscribers" on public.cms_subscribers
  for insert with check (status = 'active');

drop policy if exists "Public can insert site events" on public.site_events;
create policy "Public can insert site events" on public.site_events
  for insert with check (true);

-- Admins (allow-listed, signed in): full access.
drop policy if exists "Admins manage news" on public.cms_news;
create policy "Admins manage news" on public.cms_news
  for all to authenticated using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "Admins manage careers" on public.cms_careers;
create policy "Admins manage careers" on public.cms_careers
  for all to authenticated using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "Admins manage products" on public.cms_products;
create policy "Admins manage products" on public.cms_products
  for all to authenticated using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "Admins manage subscribers" on public.cms_subscribers;
create policy "Admins manage subscribers" on public.cms_subscribers
  for all to authenticated using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "Admins manage email logs" on public.cms_email_logs;
create policy "Admins manage email logs" on public.cms_email_logs
  for all to authenticated using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "Admins manage settings" on public.cms_settings;
create policy "Admins manage settings" on public.cms_settings
  for all to authenticated using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "Admins read admin list" on public.cms_admins;
create policy "Admins read admin list" on public.cms_admins
  for select to authenticated using (public.is_cms_admin());

drop policy if exists "Admins read form submissions" on public.form_submissions;
create policy "Admins read form submissions" on public.form_submissions
  for select to authenticated using (public.is_cms_admin());

drop policy if exists "Admins read site events" on public.site_events;
create policy "Admins read site events" on public.site_events
  for select to authenticated using (public.is_cms_admin());

-- 6. Activity summary used by the admin Activity tab and the emailed report.
create or replace function public.analytics_summary(days integer default 7)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  span integer := greatest(1, least(coalesce(days, 7), 365));
  since timestamptz := now() - make_interval(days => span);
begin
  if not (public.is_cms_admin() or coalesce(auth.role(), '') = 'service_role') then
    raise exception 'not authorized';
  end if;

  return jsonb_build_object(
    'days', span,
    'page_views', (select count(*) from site_events where event = 'page_view' and created_at >= since),
    'visitors', (select count(distinct session_id) from site_events
                 where session_id is not null and created_at >= since),
    'top_pages', coalesce((select jsonb_agg(t) from (
        select path, count(*) as total from site_events
        where event = 'page_view' and created_at >= since
        group by path order by total desc limit 10) t), '[]'::jsonb),
    'top_products', coalesce((select jsonb_agg(t) from (
        select label, count(*) as total from site_events
        where event = 'product_view' and created_at >= since
        group by label order by total desc limit 10) t), '[]'::jsonb),
    'actions', coalesce((select jsonb_agg(t) from (
        select event, coalesce(label, '') as label, count(*) as total from site_events
        where event in ('whatsapp_click', 'form_submit') and created_at >= since
        group by event, coalesce(label, '') order by total desc limit 10) t), '[]'::jsonb),
    'daily', coalesce((select jsonb_agg(t) from (
        select to_char(date_trunc('day', created_at), 'YYYY-MM-DD') as day, count(*) as total
        from site_events where event = 'page_view' and created_at >= since
        group by 1 order by 1) t), '[]'::jsonb),
    'forms', coalesce((select jsonb_agg(t) from (
        select kind, count(*) as total from form_submissions
        where created_at >= since group by kind) t), '[]'::jsonb)
  );
end;
$$;

revoke all on function public.analytics_summary(integer) from public, anon;
grant execute on function public.analytics_summary(integer) to authenticated, service_role;
