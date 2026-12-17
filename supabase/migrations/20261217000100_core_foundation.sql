create extension if not exists pgcrypto with schema extensions;

create schema if not exists core;

create type core.organization_type as enum ('personal', 'company', 'condominium', 'project_management');
create type core.membership_role as enum ('owner', 'admin', 'member', 'viewer');
create type core.application_id as enum ('bailory', 'syndory', 'renovory');

create table core.profiles (
  id uuid primary key,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_id_users_id_fk foreign key (id) references auth.users(id) on delete cascade
);

create table core.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null,
  type core.organization_type not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint organizations_name_check check (char_length(btrim(name)) between 2 and 120),
  constraint organizations_slug_check check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 3 and 63)
);
create unique index organizations_slug_uq on core.organizations(slug);

create table core.memberships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references core.organizations(id) on delete cascade,
  user_id uuid not null references core.profiles(id) on delete cascade,
  role core.membership_role not null default 'member',
  created_at timestamptz not null default now()
);
create unique index memberships_organization_user_uq on core.memberships(organization_id, user_id);
create unique index memberships_organization_id_id_uq on core.memberships(organization_id, id);
create index memberships_user_idx on core.memberships(user_id);

create table core.organization_applications (
  organization_id uuid not null references core.organizations(id) on delete cascade,
  application core.application_id not null,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  primary key (organization_id, application)
);

create table core.organization_invitations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references core.organizations(id) on delete cascade,
  email text not null,
  role core.membership_role not null default 'member',
  token_hash text not null,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  constraint organization_invitations_email_check check (char_length(email) <= 254),
  constraint organization_invitations_role_check check (role <> 'owner')
);
create unique index organization_invitations_token_hash_uq on core.organization_invitations(token_hash);
create index organization_invitations_organization_idx on core.organization_invitations(organization_id);

create table core.user_preferences (
  user_id uuid primary key references core.profiles(id) on delete cascade,
  locale text not null default 'fr-FR',
  time_zone text not null default 'Europe/Paris',
  theme text not null default 'system',
  updated_at timestamptz not null default now(),
  constraint user_preferences_locale_check check (locale in ('fr-FR', 'en')),
  constraint user_preferences_theme_check check (theme in ('light', 'dark', 'system'))
);

create table core.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  organization_id uuid references core.organizations(id) on delete set null,
  application core.application_id,
  action text not null,
  resource_type text not null,
  resource_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint audit_logs_action_check check (char_length(action) <= 100),
  constraint audit_logs_resource_type_check check (char_length(resource_type) <= 100),
  constraint audit_logs_metadata_check check (jsonb_typeof(metadata) = 'object')
);
create index audit_logs_organization_created_idx on core.audit_logs(organization_id, created_at desc);

create or replace function core.current_user_id()
returns uuid
language sql stable
set search_path = pg_catalog, core
as $$
  select coalesce(auth.uid(), nullif(current_setting('app.user_id', true), '')::uuid)
$$;

create or replace function core.is_member(target_organization_id uuid)
returns boolean
language sql stable security definer
set search_path = pg_catalog, core
as $$
  select exists (
    select 1 from core.memberships m
    where m.organization_id = target_organization_id and m.user_id = core.current_user_id()
  )
$$;

create or replace function core.has_org_role(target_organization_id uuid, allowed_roles core.membership_role[])
returns boolean
language sql stable security definer
set search_path = pg_catalog, core
as $$
  select exists (
    select 1 from core.memberships m
    where m.organization_id = target_organization_id
      and m.user_id = core.current_user_id()
      and m.role = any(allowed_roles)
  )
$$;

create or replace function core.guard_membership_owner()
returns trigger
language plpgsql security definer
set search_path = pg_catalog, core
as $$
declare
  owner_count integer;
begin
  if tg_op = 'INSERT' and new.role = 'owner' then
    if exists (select 1 from core.memberships m where m.organization_id = new.organization_id)
       and not core.has_org_role(new.organization_id, array['owner']::core.membership_role[]) then
      raise exception 'Only an organization owner may assign the owner role';
    end if;
  end if;

  if tg_op = 'UPDATE' and old.role <> new.role and old.role = 'owner'
     and not core.has_org_role(old.organization_id, array['owner']::core.membership_role[]) then
    raise exception 'Only an organization owner may change an owner role';
  end if;
  if tg_op = 'UPDATE' and new.role = 'owner' and old.role <> 'owner'
     and not core.has_org_role(new.organization_id, array['owner']::core.membership_role[]) then
    raise exception 'Only an organization owner may assign the owner role';
  end if;

  if tg_op = 'DELETE' and old.role = 'owner' then
    if exists (select 1 from core.organizations o where o.id = old.organization_id)
       and not core.has_org_role(old.organization_id, array['owner']::core.membership_role[]) then
      raise exception 'Only an organization owner may remove an owner';
    end if;
    select count(*) into owner_count from core.memberships m
    where m.organization_id = old.organization_id and m.role = 'owner';
    if owner_count <= 1 and exists (select 1 from core.organizations o where o.id = old.organization_id) then
      raise exception 'An organization must keep at least one owner';
    end if;
    return old;
  end if;

  if tg_op = 'UPDATE' and old.role = 'owner' and new.role <> 'owner' then
    select count(*) into owner_count from core.memberships m
    where m.organization_id = old.organization_id and m.role = 'owner';
    if owner_count <= 1 then raise exception 'An organization must keep at least one owner'; end if;
  end if;

  if tg_op = 'DELETE' then return old; end if;
  return new;
end
$$;
create trigger memberships_guard_owner before insert or update of role or delete on core.memberships
for each row execute function core.guard_membership_owner();

create or replace function core.write_safe_audit_event()
returns trigger
language plpgsql security definer
set search_path = pg_catalog, core
as $$
declare
  org_id uuid;
  action_name text;
  resource_id_value text;
  detail jsonb := '{}'::jsonb;
begin
  if tg_table_name = 'memberships' then
    org_id := coalesce(new.organization_id, old.organization_id);
    resource_id_value := coalesce(new.id, old.id)::text;
    action_name := case tg_op when 'INSERT' then 'membership.created' when 'UPDATE' then 'membership.role_changed' else 'membership.deleted' end;
    if tg_op = 'INSERT' then detail := jsonb_build_object('role', new.role);
    elsif tg_op = 'UPDATE' then detail := jsonb_build_object('from_role', old.role, 'to_role', new.role);
    else detail := jsonb_build_object('role', old.role); end if;
  else
    org_id := coalesce(new.organization_id, old.organization_id);
    resource_id_value := coalesce(new.application, old.application)::text;
    action_name := case tg_op when 'INSERT' then 'application_access.enabled' when 'UPDATE' then 'application_access.changed' else 'application_access.removed' end;
    if tg_op = 'INSERT' then detail := jsonb_build_object('enabled', new.enabled);
    elsif tg_op = 'UPDATE' then detail := jsonb_build_object('enabled', new.enabled);
    else detail := jsonb_build_object('enabled', old.enabled); end if;
  end if;
  if org_id is not null and not exists (select 1 from core.organizations o where o.id = org_id) then org_id := null; end if;
  insert into core.audit_logs(actor_id, organization_id, action, resource_type, resource_id, metadata)
  values (core.current_user_id(), org_id, action_name, tg_table_name, resource_id_value, detail);
  if tg_op = 'DELETE' then return old; end if;
  return new;
end
$$;
create trigger memberships_audit after insert or update or delete on core.memberships
for each row execute function core.write_safe_audit_event();
create trigger application_access_audit after insert or update or delete on core.organization_applications
for each row execute function core.write_safe_audit_event();

create or replace function core.create_organization(
  p_name text,
  p_slug text,
  p_type core.organization_type,
  p_application core.application_id
)
returns uuid
language plpgsql security definer
set search_path = pg_catalog, core
as $$
declare
  actor uuid := auth.uid();
  organization_id uuid;
begin
  if actor is null then raise exception 'Authentication required'; end if;
  if char_length(btrim(p_name)) not between 2 and 120 then raise exception 'Invalid organization name'; end if;
  if p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or char_length(p_slug) not between 3 and 63 then raise exception 'Invalid organization slug'; end if;

  insert into core.organizations(name, slug, type) values (btrim(p_name), p_slug, p_type)
  returning id into organization_id;
  insert into core.memberships(organization_id, user_id, role) values (organization_id, actor, 'owner');
  insert into core.organization_applications(organization_id, application, enabled)
  values (organization_id, p_application, true);
  insert into core.audit_logs(actor_id, organization_id, application, action, resource_type, resource_id, metadata)
  values (actor, organization_id, p_application, 'organization.created', 'organization', organization_id::text, '{}'::jsonb);
  return organization_id;
end
$$;

create or replace function core.create_profile_for_new_user()
returns trigger
language plpgsql security definer
set search_path = pg_catalog, core
as $$
begin
  insert into core.profiles(id, display_name) values (new.id, nullif(new.raw_user_meta_data ->> 'name', ''))
  on conflict (id) do nothing;
  insert into core.user_preferences(user_id) values (new.id) on conflict (user_id) do nothing;
  return new;
end
$$;
create trigger auth_user_created_profile after insert on auth.users
for each row execute function core.create_profile_for_new_user();

grant usage on schema core to authenticated;
grant usage on type core.organization_type, core.membership_role, core.application_id to authenticated;
revoke all on all tables in schema core from anon, authenticated;
grant select, update on core.profiles to authenticated;
grant select, insert, update, delete on core.organizations, core.memberships, core.organization_applications, core.organization_invitations, core.user_preferences to authenticated;
grant select on core.audit_logs to authenticated;
revoke all on function core.current_user_id() from public, anon;
revoke all on function core.is_member(uuid) from public, anon;
revoke all on function core.has_org_role(uuid, core.membership_role[]) from public, anon;
revoke all on function core.create_organization(text, text, core.organization_type, core.application_id) from public, anon;
revoke all on function core.guard_membership_owner() from public, anon, authenticated;
revoke all on function core.write_safe_audit_event() from public, anon, authenticated;
revoke all on function core.create_profile_for_new_user() from public, anon, authenticated;
grant execute on function core.current_user_id() to authenticated;
grant execute on function core.is_member(uuid) to authenticated;
grant execute on function core.has_org_role(uuid, core.membership_role[]) to authenticated;
grant execute on function core.create_organization(text, text, core.organization_type, core.application_id) to authenticated;

alter table core.profiles enable row level security; alter table core.profiles force row level security;
alter table core.organizations enable row level security; alter table core.organizations force row level security;
alter table core.memberships enable row level security; alter table core.memberships force row level security;
alter table core.organization_applications enable row level security; alter table core.organization_applications force row level security;
alter table core.organization_invitations enable row level security; alter table core.organization_invitations force row level security;
alter table core.user_preferences enable row level security; alter table core.user_preferences force row level security;
alter table core.audit_logs enable row level security; alter table core.audit_logs force row level security;

create policy profiles_select_self on core.profiles for select to authenticated using (id = core.current_user_id());
create policy profiles_update_self on core.profiles for update to authenticated using (id = core.current_user_id()) with check (id = core.current_user_id());

create policy organizations_select_member on core.organizations for select to authenticated using (core.is_member(id));
create policy organizations_update_admin on core.organizations for update to authenticated
  using (core.has_org_role(id, array['owner', 'admin']::core.membership_role[]))
  with check (core.has_org_role(id, array['owner', 'admin']::core.membership_role[]));
create policy organizations_delete_owner on core.organizations for delete to authenticated
  using (core.has_org_role(id, array['owner']::core.membership_role[]));

create policy memberships_select_member on core.memberships for select to authenticated using (core.is_member(organization_id));
create policy memberships_insert_admin on core.memberships for insert to authenticated
  with check (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]));
create policy memberships_update_admin on core.memberships for update to authenticated
  using (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]))
  with check (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]));
create policy memberships_delete_self_or_admin on core.memberships for delete to authenticated
  using (user_id = core.current_user_id() or core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]));

create policy org_applications_select_member on core.organization_applications for select to authenticated using (core.is_member(organization_id));
create policy org_applications_insert_admin on core.organization_applications for insert to authenticated
  with check (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]));
create policy org_applications_update_admin on core.organization_applications for update to authenticated
  using (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]))
  with check (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]));
create policy org_applications_delete_admin on core.organization_applications for delete to authenticated
  using (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]));

create policy invitations_select_admin on core.organization_invitations for select to authenticated
  using (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]));
create policy invitations_insert_admin on core.organization_invitations for insert to authenticated
  with check (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]));
create policy invitations_update_admin on core.organization_invitations for update to authenticated
  using (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]))
  with check (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]));
create policy invitations_delete_admin on core.organization_invitations for delete to authenticated
  using (core.has_org_role(organization_id, array['owner', 'admin']::core.membership_role[]));

create policy preferences_select_self on core.user_preferences for select to authenticated using (user_id = core.current_user_id());
create policy preferences_insert_self on core.user_preferences for insert to authenticated with check (user_id = core.current_user_id());
create policy preferences_update_self on core.user_preferences for update to authenticated using (user_id = core.current_user_id()) with check (user_id = core.current_user_id());
create policy audit_logs_select_member on core.audit_logs for select to authenticated
  using (organization_id is not null and core.is_member(organization_id));

comment on schema core is 'Shared identity, organization, membership, entitlement, preference, and audit foundation.';
comment on table core.audit_logs is 'Safe operational events only; not a regulated accounting ledger.';
