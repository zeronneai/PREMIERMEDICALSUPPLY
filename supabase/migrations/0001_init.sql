-- =====================================================================
-- Premier Medical Supply — CRM + analytics schema
-- Run in Supabase → SQL Editor (or `supabase db push`).
-- Safe to run once on a fresh project.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- Staff allow-list. Only e-mails in this table (active) can use /portal.
-- Add people here AND invite them in Authentication → Users.
-- ---------------------------------------------------------------------
create table if not exists public.staff (
  email       text primary key check (email = lower(email)),
  full_name   text,
  role        text not null default 'staff' check (role in ('admin', 'staff')),
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create or replace function public.is_staff()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.staff
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
      and active
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.staff
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
      and active and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------
-- Leads / requisitions
-- ---------------------------------------------------------------------
create sequence if not exists public.lead_ref_seq start 1001;

create table if not exists public.leads (
  id                 uuid primary key default gen_random_uuid(),
  reference          text not null unique default ('PMS-' || nextval('public.lead_ref_seq')::text),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),

  type               text not null default 'supplies'
                     check (type in ('supplies', 'equipment', 'coverage', 'referral', 'contact', 'phone', 'walk_in')),
  status             text not null default 'new'
                     check (status in ('new', 'contacted', 'verifying', 'ordered', 'delivered', 'lost')),
  priority           text not null default 'normal' check (priority in ('low', 'normal', 'high')),
  assigned_to        text,           -- staff e-mail
  next_follow_up     date,
  estimated_value    numeric(10,2),
  recurring          boolean not null default false,  -- monthly delivery customer
  tags               text[] not null default '{}',
  lost_reason        text,

  -- contact (keep to the minimum needed — see README "HIPAA")
  full_name          text not null check (char_length(full_name) between 1 and 120),
  phone              text not null check (char_length(phone) between 7 and 30),
  email              text check (email is null or char_length(email) <= 160),
  preferred_contact  text check (preferred_contact in ('call', 'text', 'email', 'whatsapp')),
  language           text check (language in ('en', 'es')),
  zip                text check (zip is null or zip ~ '^[0-9]{5}$'),

  -- request
  for_whom           text check (for_whom in ('self', 'family', 'client')),
  products           text[] not null default '{}',
  payment_preference text check (payment_preference in ('insurance', 'private', 'unsure')),
  insurance_plan     text check (insurance_plan is null or char_length(insurance_plan) <= 120),
  organization       text check (organization is null or char_length(organization) <= 160),
  referrer_role      text,
  message            text check (message is null or char_length(message) <= 2000),
  consent            boolean not null default false,

  -- attribution
  source             text not null default 'website',  -- website | phone | walk_in | referral | other
  page_path          text,
  landing_page       text,
  referrer           text,
  utm_source         text,
  utm_medium         text,
  utm_campaign       text,
  session_id         text
);

create index if not exists leads_created_idx on public.leads (created_at desc);
create index if not exists leads_status_idx  on public.leads (status);
create index if not exists leads_type_idx    on public.leads (type);
create index if not exists leads_follow_idx  on public.leads (next_follow_up) where next_follow_up is not null;

-- ---------------------------------------------------------------------
-- Activity timeline (notes, status changes, assignments)
-- ---------------------------------------------------------------------
create table if not exists public.lead_activities (
  id           bigint generated always as identity primary key,
  lead_id      uuid not null references public.leads(id) on delete cascade,
  created_at   timestamptz not null default now(),
  author_email text,
  kind         text not null check (kind in ('created', 'note', 'status', 'assignment', 'call', 'text', 'email')),
  body         text,
  from_status  text,
  to_status    text
);
create index if not exists lead_activities_lead_idx on public.lead_activities (lead_id, created_at desc);

-- updated_at + automatic timeline entries
create or replace function public.leads_touch()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    insert into public.lead_activities (lead_id, kind, body, author_email)
    values (new.id, 'created', 'Lead created from ' || new.source, auth.jwt() ->> 'email');
    return new;
  end if;

  new.updated_at := now();
  if new.status is distinct from old.status then
    insert into public.lead_activities (lead_id, kind, from_status, to_status, author_email)
    values (new.id, 'status', old.status, new.status, auth.jwt() ->> 'email');
  end if;
  if new.assigned_to is distinct from old.assigned_to then
    insert into public.lead_activities (lead_id, kind, body, author_email)
    values (new.id, 'assignment', coalesce(new.assigned_to, 'unassigned'), auth.jwt() ->> 'email');
  end if;
  return new;
end $$;

drop trigger if exists leads_touch_ins on public.leads;
create trigger leads_touch_ins after insert on public.leads
  for each row execute function public.leads_touch();
drop trigger if exists leads_touch_upd on public.leads;
create trigger leads_touch_upd before update on public.leads
  for each row execute function public.leads_touch();

-- ---------------------------------------------------------------------
-- First-party, anonymous web analytics (no IP, no cookies)
-- ---------------------------------------------------------------------
create table if not exists public.page_events (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  kind          text not null check (kind in ('pageview', 'event')),
  name          text,            -- event name: call_click, lead_submit, ...
  path          text not null,
  lang          text,
  session_id    text,
  referrer_host text,
  utm_source    text,
  utm_medium    text,
  utm_campaign  text,
  device        text,            -- mobile | tablet | desktop
  country       text,
  region        text,
  city          text
);
create index if not exists page_events_created_idx on public.page_events (created_at desc);
create index if not exists page_events_kind_idx on public.page_events (kind, created_at desc);

-- ---------------------------------------------------------------------
-- Row Level Security
-- Public writes happen ONLY through the Next.js API routes using the
-- service-role key, so anon gets no policies at all.
-- ---------------------------------------------------------------------
alter table public.staff           enable row level security;
alter table public.leads           enable row level security;
alter table public.lead_activities enable row level security;
alter table public.page_events     enable row level security;

drop policy if exists staff_read on public.staff;
create policy staff_read on public.staff for select to authenticated using (public.is_staff());
drop policy if exists staff_admin_write on public.staff;
create policy staff_admin_write on public.staff for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists leads_staff_select on public.leads;
create policy leads_staff_select on public.leads for select to authenticated using (public.is_staff());
drop policy if exists leads_staff_insert on public.leads;
create policy leads_staff_insert on public.leads for insert to authenticated with check (public.is_staff());
drop policy if exists leads_staff_update on public.leads;
create policy leads_staff_update on public.leads for update to authenticated using (public.is_staff()) with check (public.is_staff());
drop policy if exists leads_admin_delete on public.leads;
create policy leads_admin_delete on public.leads for delete to authenticated using (public.is_admin());

drop policy if exists act_staff_select on public.lead_activities;
create policy act_staff_select on public.lead_activities for select to authenticated using (public.is_staff());
drop policy if exists act_staff_insert on public.lead_activities;
create policy act_staff_insert on public.lead_activities for insert to authenticated with check (public.is_staff());

drop policy if exists events_staff_select on public.page_events;
create policy events_staff_select on public.page_events for select to authenticated using (public.is_staff());

-- ---------------------------------------------------------------------
-- Analytics helpers for the portal (RLS still applies: security invoker)
-- Day buckets use El Paso time (America/Denver).
-- ---------------------------------------------------------------------
create or replace function public.portal_traffic_daily(p_days int default 30)
returns table (day date, pageviews bigint, sessions bigint, leads bigint)
language sql stable security invoker set search_path = public as $$
  with days as (
    select generate_series(
      (now() at time zone 'America/Denver')::date - (p_days - 1),
      (now() at time zone 'America/Denver')::date,
      interval '1 day'
    )::date as day
  ),
  pv as (
    select (created_at at time zone 'America/Denver')::date as day,
           count(*) filter (where kind = 'pageview') as pageviews,
           count(distinct session_id) as sessions
    from page_events
    where created_at >= now() - make_interval(days => p_days + 1)
    group by 1
  ),
  ld as (
    select (created_at at time zone 'America/Denver')::date as day, count(*) as leads
    from leads
    where created_at >= now() - make_interval(days => p_days + 1)
    group by 1
  )
  select d.day, coalesce(pv.pageviews, 0), coalesce(pv.sessions, 0), coalesce(ld.leads, 0)
  from days d
  left join pv on pv.day = d.day
  left join ld on ld.day = d.day
  order by d.day;
$$;

create or replace function public.portal_breakdown(p_dimension text, p_days int default 30, p_limit int default 10)
returns table (label text, total bigint)
language plpgsql stable security invoker set search_path = public as $$
begin
  if p_dimension not in ('path', 'referrer_host', 'utm_source', 'device', 'city', 'lang', 'country') then
    raise exception 'invalid dimension';
  end if;
  return query execute format(
    'select coalesce(nullif(%1$I, ''''), ''(direct / none)'')::text as label, count(*)::bigint as total
       from page_events
      where kind = ''pageview'' and created_at >= now() - make_interval(days => $1)
      group by 1 order by 2 desc limit $2',
    p_dimension
  ) using p_days, p_limit;
end $$;

create or replace function public.portal_event_counts(p_days int default 30)
returns table (name text, total bigint)
language sql stable security invoker set search_path = public as $$
  select name, count(*) from page_events
  where kind = 'event' and created_at >= now() - make_interval(days => p_days)
  group by 1 order by 2 desc;
$$;

grant usage on sequence public.lead_ref_seq to authenticated, service_role;
grant execute on function public.portal_traffic_daily(int) to authenticated;
grant execute on function public.portal_breakdown(text, int, int) to authenticated;
grant execute on function public.portal_event_counts(int) to authenticated;
revoke execute on function public.portal_traffic_daily(int) from anon;
revoke execute on function public.portal_breakdown(text, int, int) from anon;
revoke execute on function public.portal_event_counts(int) from anon;

-- ---------------------------------------------------------------------
-- Realtime: the portal inbox updates live when a new lead arrives.
-- ---------------------------------------------------------------------
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'leads'
  ) then
    alter publication supabase_realtime add table public.leads;
  end if;
end $$;

-- ---------------------------------------------------------------------
-- Retention: keep raw analytics 13 months. Schedule with pg_cron if wanted:
--   select cron.schedule('pms-events-retention', '0 4 * * *',
--     $$delete from public.page_events where created_at < now() - interval '13 months'$$);
-- ---------------------------------------------------------------------
