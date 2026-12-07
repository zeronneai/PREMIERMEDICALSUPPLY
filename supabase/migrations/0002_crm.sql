-- =====================================================================
-- Premier Medical Supply — CRM extras (run AFTER 0001_init.sql)
-- Calendar, refills (recurring deliveries), document checklist,
-- referrer directory and message templates.
-- Safe to re-run.
-- NOTE: the document checklist only tracks STATUS. It does not store files,
-- so no medical records live in this database.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Referrer directory (doctors, clinics, hospitals, home health, case managers)
-- ---------------------------------------------------------------------
create table if not exists public.referrers (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  name          text not null check (char_length(name) between 1 and 160),
  kind          text not null default 'clinic'
                check (kind in ('physician', 'clinic', 'hospital', 'home_health', 'hospice', 'case_manager', 'other')),
  contact_name  text,
  phone         text,
  fax           text,
  email         text,
  address       text,
  notes         text check (notes is null or char_length(notes) <= 2000),
  active        boolean not null default true
);
create index if not exists referrers_name_idx on public.referrers (lower(name));

alter table public.leads add column if not exists referrer_id uuid references public.referrers(id) on delete set null;
create index if not exists leads_referrer_idx on public.leads (referrer_id) where referrer_id is not null;

-- ---------------------------------------------------------------------
-- Calendar: deliveries, pickups, follow-ups, appointments, events
-- ---------------------------------------------------------------------
create table if not exists public.events (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  created_by   text,
  title        text not null check (char_length(title) between 1 and 160),
  kind         text not null default 'follow_up'
               check (kind in ('delivery', 'pickup', 'follow_up', 'appointment', 'refill', 'event', 'other')),
  starts_at    timestamptz not null,
  ends_at      timestamptz,
  all_day      boolean not null default false,
  status       text not null default 'scheduled' check (status in ('scheduled', 'done', 'canceled')),
  lead_id      uuid references public.leads(id) on delete cascade,
  assigned_to  text,
  location     text,
  notes        text check (notes is null or char_length(notes) <= 2000)
);
create index if not exists events_starts_idx on public.events (starts_at);
create index if not exists events_lead_idx on public.events (lead_id);

-- ---------------------------------------------------------------------
-- Refill plans (monthly incontinence deliveries, etc.)
-- ---------------------------------------------------------------------
create table if not exists public.refill_plans (
  id                    uuid primary key default gen_random_uuid(),
  created_at            timestamptz not null default now(),
  lead_id               uuid not null references public.leads(id) on delete cascade,
  products              text[] not null default '{}',
  quantity              text,                 -- free text, e.g. "2 cases briefs M"
  interval_days         int not null default 30 check (interval_days between 1 and 365),
  next_date             date not null,
  reminder_days_before  int not null default 3 check (reminder_days_before between 0 and 30),
  last_reminded_at      timestamptz,
  active                boolean not null default true,
  notes                 text check (notes is null or char_length(notes) <= 1000)
);
create index if not exists refill_next_idx on public.refill_plans (next_date) where active;

-- ---------------------------------------------------------------------
-- Document checklist per lead. Template is editable (our best guess for DME).
-- ---------------------------------------------------------------------
create table if not exists public.document_templates (
  id      bigint generated always as identity primary key,
  name    text not null unique,
  sort    int not null default 0,
  active  boolean not null default true
);
insert into public.document_templates (name, sort) values
  ('Prescription / order from doctor', 10),
  ('Insurance eligibility verified', 20),
  ('Prior authorization', 30),
  ('Physician notes / CMN', 40),
  ('Signed delivery ticket (proof of delivery)', 50)
on conflict (name) do nothing;

create table if not exists public.lead_documents (
  id          bigint generated always as identity primary key,
  lead_id     uuid not null references public.leads(id) on delete cascade,
  name        text not null,
  status      text not null default 'needed' check (status in ('needed', 'requested', 'received', 'not_needed')),
  note        text check (note is null or char_length(note) <= 500),
  updated_at  timestamptz not null default now(),
  updated_by  text,
  unique (lead_id, name)
);
create index if not exists lead_documents_lead_idx on public.lead_documents (lead_id);

-- Creates the checklist for a lead from the active template (idempotent).
create or replace function public.seed_lead_documents(p_lead uuid)
returns void language sql security invoker set search_path = public as $$
  insert into public.lead_documents (lead_id, name)
  select p_lead, t.name from public.document_templates t where t.active order by t.sort
  on conflict (lead_id, name) do nothing;
$$;

-- ---------------------------------------------------------------------
-- Message templates (WhatsApp / SMS / e-mail). {{name}} {{reference}} {{date}}
-- ---------------------------------------------------------------------
create table if not exists public.message_templates (
  id        bigint generated always as identity primary key,
  name      text not null,
  language  text not null default 'es' check (language in ('en', 'es')),
  channel   text not null default 'any' check (channel in ('any', 'whatsapp', 'sms', 'email')),
  body      text not null check (char_length(body) <= 2000),
  sort      int not null default 0,
  active    boolean not null default true,
  unique (name, language)
);
insert into public.message_templates (name, language, body, sort) values
  ('Primer contacto', 'es', 'Hola {{name}}, le saluda Premier Medical Supply en El Paso. Recibimos su solicitud {{reference}}. ¿Le parece si le llamamos hoy para confirmar lo que necesita?', 10),
  ('First contact', 'en', 'Hi {{name}}, this is Premier Medical Supply in El Paso. We received your request {{reference}}. Is now a good time for a quick call to confirm what you need?', 10),
  ('Faltan documentos', 'es', 'Hola {{name}}, para avanzar con su pedido {{reference}} necesitamos la orden de su doctor. Si nos da el nombre del consultorio, nosotros la pedimos.', 20),
  ('Missing paperwork', 'en', 'Hi {{name}}, to move forward with {{reference}} we need the order from your doctor. Share the office name and we will request it for you.', 20),
  ('Confirmar entrega', 'es', 'Hola {{name}}, su entrega está programada para el {{date}}. Responda este mensaje si necesita cambiar el horario.', 30),
  ('Delivery confirmation', 'en', 'Hi {{name}}, your delivery is scheduled for {{date}}. Reply here if you need to change the time.', 30),
  ('Recordatorio de resurtido', 'es', 'Hola {{name}}, se acerca la fecha de su próximo pedido ({{date}}). ¿Le enviamos lo mismo de siempre?', 40),
  ('Refill reminder', 'en', 'Hi {{name}}, your next order is coming up ({{date}}). Should we send the usual?', 40)
on conflict (name, language) do nothing;

-- ---------------------------------------------------------------------
-- Timeline kinds for the new features
-- ---------------------------------------------------------------------
alter table public.lead_activities drop constraint if exists lead_activities_kind_check;
alter table public.lead_activities add constraint lead_activities_kind_check
  check (kind in ('created', 'note', 'status', 'assignment', 'call', 'text', 'email', 'whatsapp', 'event', 'document', 'refill', 'system'));

-- ---------------------------------------------------------------------
-- Row Level Security — staff only, like 0001
-- ---------------------------------------------------------------------
alter table public.referrers          enable row level security;
alter table public.events             enable row level security;
alter table public.refill_plans       enable row level security;
alter table public.document_templates enable row level security;
alter table public.lead_documents     enable row level security;
alter table public.message_templates  enable row level security;

do $$
declare t text;
begin
  foreach t in array array['referrers', 'events', 'refill_plans', 'document_templates', 'lead_documents', 'message_templates'] loop
    execute format('drop policy if exists %I on public.%I', t || '_staff_all', t);
    execute format('create policy %I on public.%I for all to authenticated using (public.is_staff()) with check (public.is_staff())', t || '_staff_all', t);
  end loop;
end $$;
