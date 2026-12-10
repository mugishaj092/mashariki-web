-- =========================================================================
-- Remove the "Full access for authenticated admins ..." policies.
-- Despite their names they apply to every role (including anonymous visitors)
-- with `using (true)`, so the public key could read, change and delete all CMS
-- content, subscribers and email logs. The "Admins manage ..." policies
-- (is_cms_admin()) and the public read/subscribe policies stay in place.
-- =========================================================================

begin;

-- Stop without changing anything if no confirmed admin account exists,
-- otherwise removing these policies would lock everyone out of the admin.
do $$
begin
  if not exists (
    select 1
    from auth.users u
    join public.cms_admins a on lower(a.email) = lower(u.email)
    where u.email_confirmed_at is not null
  ) then
    raise exception 'Stopped: no confirmed admin account is listed in cms_admins. Nothing was changed.';
  end if;
end $$;

drop policy if exists "Full access for authenticated admins" on public.cms_news;
drop policy if exists "Full access for authenticated admins careers" on public.cms_careers;
drop policy if exists "Full access for authenticated admins products" on public.cms_products;
drop policy if exists "Full access for authenticated admins settings" on public.cms_settings;
drop policy if exists "Full access for authenticated admins subscribers" on public.cms_subscribers;
drop policy if exists "Full access for authenticated admins email logs" on public.cms_email_logs;

commit;
