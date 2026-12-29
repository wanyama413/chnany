-- Safe to rerun after either earlier branding version. A conflicting slug
-- rolls back the changes, preserving existing content for review.
begin;
create function pg_temp.update_public_brand(value jsonb)
returns jsonb language sql immutable strict as $$
  select regexp_replace(
    regexp_replace(
      regexp_replace(
        regexp_replace(
          regexp_replace(replace(value::text, 'chnany', 'chnanj'), 'chnany', 'CHNANJ', 'gi'),
          '(Association (of )?)New York\y', '\1New Jersey', 'g'),
        '(association (of )?)new york\y', '\1new jersey', 'g'),
      '((Association|ASSOCIATION) (of )?)NY\y', '\1NJ', 'g'),
    '(association (of )?)ny\y', '\1nj', 'g')::jsonb
$$;

update public.articles
set id = replace(id,'chnany','chnanj'),
    payload = pg_temp.update_public_brand(payload)
where payload is distinct from pg_temp.update_public_brand(payload);

update public.member_profiles
set payload = pg_temp.update_public_brand(payload)
where payload is distinct from pg_temp.update_public_brand(payload);

update public.site_collections
set payload = pg_temp.update_public_brand(payload)
where payload is distinct from pg_temp.update_public_brand(payload);

drop function pg_temp.update_public_brand(jsonb);
commit;
