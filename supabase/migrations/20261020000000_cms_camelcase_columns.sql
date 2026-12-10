-- The CMS tables already existed with snake_case column names (title_zh,
-- created_at, ...) before the first migration ran, so "create table if not
-- exists" left them unchanged. The website reads and writes camelCase columns
-- ("titleZh", "createdAt", ...). Rename the old columns so both match.
-- Each rename only runs when the old column exists and the new one does not,
-- so this is safe to run more than once.

do $$
declare
  r record;
begin
  for r in
    select * from (values
      ('cms_news', 'title_zh', 'titleZh'),
      ('cms_news', 'category_zh', 'categoryZh'),
      ('cms_news', 'excerpt_zh', 'excerptZh'),
      ('cms_news', 'content_zh', 'contentZh'),
      ('cms_news', 'created_at', 'createdAt'),
      ('cms_careers', 'title_zh', 'titleZh'),
      ('cms_careers', 'department_zh', 'departmentZh'),
      ('cms_careers', 'location_zh', 'locationZh'),
      ('cms_careers', 'description_zh', 'descriptionZh'),
      ('cms_careers', 'created_at', 'createdAt'),
      ('cms_products', 'name_zh', 'nameZh'),
      ('cms_products', 'category_zh', 'categoryZh'),
      ('cms_products', 'category_key', 'categoryKey'),
      ('cms_products', 'tagline_zh', 'taglineZh'),
      ('cms_products', 'description_zh', 'descriptionZh'),
      ('cms_products', 'badge_zh', 'badgeZh'),
      ('cms_products', 'features_zh', 'featuresZh'),
      ('cms_products', 'created_at', 'createdAt'),
      ('cms_settings', 'updated_at', 'updatedAt'),
      ('cms_subscribers', 'subscribed_at', 'subscribedAt'),
      ('cms_email_logs', 'trigger_type', 'triggerType'),
      ('cms_email_logs', 'recipient_count', 'recipientCount'),
      ('cms_email_logs', 'sent_at', 'sentAt')
    ) as t(table_name, old_name, new_name)
  loop
    if exists (
      select 1 from information_schema.columns
      where table_schema = 'public' and table_name = r.table_name and column_name = r.old_name
    ) and not exists (
      select 1 from information_schema.columns
      where table_schema = 'public' and table_name = r.table_name and column_name = r.new_name
    ) then
      execute format('alter table public.%I rename column %I to %I', r.table_name, r.old_name, r.new_name);
    end if;
  end loop;
end
$$;

-- Make the API see the new column names immediately.
notify pgrst, 'reload schema';
