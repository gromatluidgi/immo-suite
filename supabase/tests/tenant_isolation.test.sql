create extension if not exists pgtap with schema extensions;
begin;
select extensions.plan(8);

insert into auth.users (id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
values
  ('10000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'rls-a@example.test', '', now(), '{}'::jsonb, '{}'::jsonb),
  ('10000000-0000-4000-8000-000000000002', 'authenticated', 'authenticated', 'rls-b@example.test', '', now(), '{}'::jsonb, '{}'::jsonb)
on conflict (id) do nothing;

insert into core.organizations(id, name, slug, type) values
  ('20000000-0000-4000-8000-000000000001', 'Fixture A', 'fixture-a-rls', 'personal'),
  ('20000000-0000-4000-8000-000000000002', 'Fixture B', 'fixture-b-rls', 'company'),
  ('20000000-0000-4000-8000-000000000003', 'Fixture C', 'fixture-c-rls', 'project_management');
insert into core.memberships(organization_id, user_id, role) values
  ('20000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', 'owner'),
  ('20000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000002', 'owner'),
  ('20000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000002', 'owner'),
  ('20000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000001', 'admin');
insert into core.organization_applications(organization_id, application, enabled) values
  ('20000000-0000-4000-8000-000000000001', 'bailory', true),
  ('20000000-0000-4000-8000-000000000002', 'renovory', true);

set local role authenticated;
select set_config('app.user_id', '10000000-0000-4000-8000-000000000001', true);

select extensions.is(
  (select count(*)::integer from core.organizations where id = '20000000-0000-4000-8000-000000000002'),
  0,
  'a member cannot read another organization'
);
select extensions.throws_ok(
  $$insert into core.memberships(organization_id, user_id, role) values ('20000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000001', 'member')$$,
  '42501', null, 'a member cannot add themselves to another organization'
);
with changed as (
  update core.organizations
  set name = 'Tampered'
  where id = '20000000-0000-4000-8000-000000000002'
  returning 1
)
select extensions.is(
  (select count(*)::integer from changed),
  0,
  'a member cannot update another organization'
);
with removed as (
  delete from core.memberships
  where organization_id = '20000000-0000-4000-8000-000000000002'
    and user_id = '10000000-0000-4000-8000-000000000002'
  returning 1
)
select extensions.is(
  (select count(*)::integer from removed),
  0,
  'a member cannot delete another organization membership'
);
select extensions.is(
  (select count(*)::integer from core.organization_applications where organization_id = '20000000-0000-4000-8000-000000000002'),
  0,
  'application entitlements are isolated by organization'
);
select extensions.throws_ok(
  $$update core.memberships set role = 'owner' where organization_id = '20000000-0000-4000-8000-000000000003' and user_id = '10000000-0000-4000-8000-000000000001'$$,
  'P0001', 'Only an organization owner may assign the owner role', 'an admin cannot promote themselves to owner'
);
select extensions.throws_ok(
  $$delete from core.memberships where organization_id = '20000000-0000-4000-8000-000000000001' and user_id = '10000000-0000-4000-8000-000000000001'$$,
  'P0001', 'An organization must keep at least one owner', 'the last organization owner cannot leave'
);

reset role;
set local role anon;
select extensions.throws_ok(
  $$select * from core.organizations$$,
  '42501', null, 'anonymous requests cannot query the private core schema'
);

reset role;
select * from extensions.finish();
rollback;
