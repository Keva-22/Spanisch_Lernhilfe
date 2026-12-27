-- Spanisch-Lernbox · Datenbank, Teil 1: Schul-Login
--
-- Ausführen: Supabase → SQL Editor → alles einfügen → die zwei Platzhalter in Schritt 1 ersetzen → Run.
-- Die ausgefüllte Fassung NICHT ins Repo speichern (Repo ist öffentlich).
-- Mehrmals ausführen ist erlaubt: Vorhandene Profile bleiben erhalten.

begin;

-- „private“ ist über die Datenschnittstelle nicht erreichbar
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- 1. Welche Schule darf hinein? (genau eine Zeile)
create table if not exists private.school (
  only_row boolean primary key default true check (only_row),
  tenant_id uuid not null,
  email_domain text not null check (email_domain ~ '^[a-z0-9-]+(\.[a-z0-9-]+)+$')
);
alter table private.school enable row level security;   -- ohne Regel = für niemanden lesbar

insert into private.school (tenant_id, email_domain)
values (
  '<TENANT-ID>',                              -- z. B. 1a2b3c4d-1234-1234-1234-1a2b3c4d5e6f
  ltrim(lower(trim('<SCHUL-DOMAIN>')), '@')   -- Teil nach dem @ der Schul-E-Mail
)
on conflict (only_row) do update
  set tenant_id = excluded.tenant_id, email_domain = excluded.email_domain;

-- 2. Kommt eine Anmeldung von der Schule? Drei Dinge müssen stimmen: Tenant-ID, Herkunft und E-Mail-Endung.
--    Gäste (z. B. Externe im Schul-Teams) haben dieselbe Tenant-ID. Woher sie wirklich kommen, sagt Microsoft im Feld
--    „idp“; fehlt es, gilt „iss“. Nur auf die E-Mail ist kein Verlass: Bei Gästen kann eine beliebige Adresse stehen.
create or replace function private.is_school_login(provider text, claims jsonb)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from private.school s
    where provider = 'azure'
      and claims ->> 'iss' = 'https://login.microsoftonline.com/' || s.tenant_id || '/v2.0'
      and coalesce(claims #>> '{custom_claims,idp}', claims ->> 'iss')
        ~ ('^https://(login\.microsoftonline\.com|sts\.windows\.net)/' || s.tenant_id || '/')
      and lower(regexp_replace(claims ->> 'email', '^.*@', '')) = s.email_domain
  );
$$;

-- 3. Bevor ein Konto entsteht: alles ablehnen, was nicht nachweislich von der Schule kommt.
--    Einschalten: Authentication → Auth Hooks → „Before User Created hook“ → only_school_accounts (docs/AUTH-SETUP.md)
create or replace function public.only_school_accounts(event jsonb)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if private.is_school_login(event #>> '{user,app_metadata,provider}', event #> '{user,user_metadata}') then
    return '{}'::jsonb;
  end if;
  -- Fehlersuche: Dashboard → Logs → Postgres. Ohne Name und Adresse, nur woher das Konto kommt.
  raise log 'Schul-Login abgewiesen: Anbieter %, Tenant %, Herkunft %, E-Mail-Domain %',
    event #>> '{user,app_metadata,provider}',
    event #>> '{user,user_metadata,iss}',
    event #>> '{user,user_metadata,custom_claims,idp}',
    regexp_replace(event #>> '{user,user_metadata,email}', '^.*@', '');
  return jsonb_build_object('error', jsonb_build_object('http_code', 403, 'message', 'school_account_required'));
end;
$$;

-- 4. Gehört das angemeldete Konto zur Schule? Läuft bei JEDEM Datenzugriff mit (siehe Zugriffsregeln).
--    Alle Anmeldungen des Kontos müssen von der Schule sein, sonst ist es gesperrt.
create or replace function private.is_school_account()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select coalesce(bool_and(private.is_school_login(i.provider, i.identity_data)), false)
  from auth.identities i
  where i.user_id = (select auth.uid());
$$;

-- 5. Profil: entsteht automatisch beim ersten Login, verschwindet mit dem Konto
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null,
  email text not null,
  created_at timestamptz not null default now()
);

create or replace function private.create_profile()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, email)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), coalesce(new.email, ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace trigger create_profile
  after insert on auth.users
  for each row execute function private.create_profile();

-- Konten, die es schon vor diesem Skript gab, bekommen ihr Profil jetzt
insert into public.profiles (id, display_name, email)
select id, coalesce(raw_user_meta_data ->> 'full_name', ''), coalesce(email, '')
from auth.users
on conflict (id) do nothing;

-- 6. Zugriffsregeln: nur das eigene Profil lesen, und nur mit Schulkonto. Ändern kann es niemand von außen.
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;

do $$
begin
  create policy "read own profile" on public.profiles
    for select to authenticated
    using (id = (select auth.uid()) and (select private.is_school_account()));
exception
  when duplicate_object then null;   -- Regel gibt es schon
end;
$$;

-- 7. Wer darf die Funktionen aufrufen?
revoke execute on all functions in schema private from public, anon, authenticated;
grant execute on function private.is_school_account() to authenticated;

revoke execute on function public.only_school_accounts(jsonb) from public, anon, authenticated;
grant usage on schema public to supabase_auth_admin;
grant execute on function public.only_school_accounts(jsonb) to supabase_auth_admin;

commit;

-- Selbsttest: Hier muss überall ✅ stehen.
with school as (
  select 'https://login.microsoftonline.com/' || tenant_id || '/v2.0' as issuer, 'test@' || email_domain as email
  from private.school
),
checks (nr, "Prüfung", passed) as (
  select 1, 'Schulkonto kommt hinein',
    private.is_school_login('azure', jsonb_build_object('iss', issuer, 'email', email)) from school
  union all
  select 2, 'Konto einer anderen Schule wird abgewiesen',
    not private.is_school_login('azure', jsonb_build_object(
      'iss', 'https://login.microsoftonline.com/00000000-0000-0000-0000-000000000000/v2.0', 'email', email)) from school
  union all
  select 3, 'Gast im Schul-Teams wird abgewiesen, auch mit erfundener Schul-Adresse',
    not private.is_school_login('azure', jsonb_build_object('iss', issuer, 'email', 'gast@example.com'))
    and not private.is_school_login('azure', jsonb_build_object('iss', issuer, 'email', email,
      'custom_claims', jsonb_build_object('idp', 'live.com'))) from school
  union all
  select 4, 'Anmeldung ohne Microsoft wird abgewiesen',
    not private.is_school_login('email', jsonb_build_object('iss', issuer, 'email', email)) from school
  union all
  select 5, 'Zugriffsregeln für Profile sind an',
    (select relrowsecurity from pg_class where oid = 'public.profiles'::regclass)
)
select "Prüfung", case when passed then '✅' else '❌' end as "Ergebnis" from checks order by nr;
