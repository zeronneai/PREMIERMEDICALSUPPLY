-- =====================================================================
-- Premier MedSource — B2B surgical model (run AFTER 0001 and 0002)
-- Requests now carry WHO is asking (audience), WHICH specialties and
-- WHAT they need (type), so the portal can sort them by area.
-- Safe to re-run.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. New request fields
-- ---------------------------------------------------------------------
alter table public.leads add column if not exists audience         text;
alter table public.leads add column if not exists specialties      text[] not null default '{}';
alter table public.leads add column if not exists job_title        text;
alter table public.leads add column if not exists product_interest text;
alter table public.leads add column if not exists case_date        date;
alter table public.leads add column if not exists city             text;
alter table public.leads add column if not exists linkedin_url     text;
alter table public.leads add column if not exists experience       text;

alter table public.leads drop constraint if exists leads_audience_check;
alter table public.leads add constraint leads_audience_check
  check (audience is null or audience in ('surgeon_practice', 'hospital_asc', 'manufacturer', 'candidate', 'other'));

-- Request types: the B2B ones first, the old ones kept so history still loads.
alter table public.leads drop constraint if exists leads_type_check;
alter table public.leads add constraint leads_type_check
  check (type in (
    'product_inquiry', 'availability', 'case_support', 'evaluation', 'partnership', 'job_application',
    'contact', 'phone', 'walk_in', 'event',
    'supplies', 'equipment', 'coverage', 'referral'
  ));
alter table public.leads alter column type set default 'product_inquiry';

-- B2B contacts often prefer e-mail: phone becomes optional.
alter table public.leads alter column phone drop not null;
alter table public.leads drop constraint if exists leads_phone_check;
alter table public.leads add constraint leads_phone_check
  check (phone is null or char_length(phone) between 7 and 30);

alter table public.leads drop constraint if exists leads_job_title_check;
alter table public.leads add constraint leads_job_title_check check (job_title is null or char_length(job_title) <= 120);
alter table public.leads drop constraint if exists leads_product_interest_check;
alter table public.leads add constraint leads_product_interest_check check (product_interest is null or char_length(product_interest) <= 300);

-- New references read PM-1001, PM-1002…
alter table public.leads alter column reference set default ('PM-' || nextval('public.lead_ref_seq')::text);

create index if not exists leads_audience_idx    on public.leads (audience);
create index if not exists leads_specialties_idx on public.leads using gin (specialties);

-- ---------------------------------------------------------------------
-- 2. Calendar kinds for a surgical distributor
-- ---------------------------------------------------------------------
alter table public.events drop constraint if exists events_kind_check;
alter table public.events add constraint events_kind_check
  check (kind in ('case_coverage', 'inservice', 'demo', 'meeting', 'interview', 'follow_up', 'event',
                  'delivery', 'pickup', 'appointment', 'refill', 'other'));

-- ---------------------------------------------------------------------
-- 3. Accounts directory (was "referrers"): facilities, practices, manufacturers
-- ---------------------------------------------------------------------
alter table public.referrers drop constraint if exists referrers_kind_check;
alter table public.referrers add constraint referrers_kind_check
  check (kind in ('hospital', 'asc', 'practice', 'manufacturer', 'gpo', 'physician', 'clinic',
                  'home_health', 'hospice', 'case_manager', 'other'));

-- ---------------------------------------------------------------------
-- 4. Checklist: the steps between "I want to use this" and a PO
-- ---------------------------------------------------------------------
update public.document_templates set active = false
 where name in ('Prescription / order from doctor', 'Insurance eligibility verified', 'Prior authorization',
                'Physician notes / CMN', 'Signed delivery ticket (proof of delivery)');
insert into public.document_templates (name, sort) values
  ('Product literature / IFU sent', 110),
  ('Pricing confirmed with manufacturer', 120),
  ('Value analysis / new product request submitted', 130),
  ('Facility approval received', 140),
  ('Case date and sizes confirmed', 150),
  ('In-service or case coverage scheduled', 160),
  ('PO received', 170)
on conflict (name) do update set active = true, sort = excluded.sort;

-- ---------------------------------------------------------------------
-- 5. Message templates for surgeons, facilities, partners and candidates
-- ---------------------------------------------------------------------
update public.message_templates set active = false
 where name in ('Primer contacto', 'First contact', 'Faltan documentos', 'Missing paperwork',
                'Confirmar entrega', 'Delivery confirmation', 'Recordatorio de resurtido', 'Refill reminder');
insert into public.message_templates (name, language, channel, body, sort) values
  ('Inquiry received', 'en', 'any', 'Hi {{name}}, this is Premier MedSource. Thank you for your inquiry ({{reference}}). I''d like to learn a bit more about what you need. Is there a good time to connect today?', 110),
  ('Solicitud recibida', 'es', 'any', 'Hola {{name}}, le saluda Premier MedSource. Gracias por su solicitud ({{reference}}). Me gustaría conocer un poco más de lo que necesita. ¿Hay un buen momento para hablar hoy?', 110),
  ('Case confirmed', 'en', 'any', 'Hi {{name}}, availability is confirmed for your case on {{date}}. We''ll keep the OR team posted and follow up with purchasing afterward.', 120),
  ('Caso confirmado', 'es', 'any', 'Hola {{name}}, confirmamos disponibilidad para su caso del {{date}}. Mantendremos informado al equipo de quirófano y daremos seguimiento con compras.', 120),
  ('Literature and in-service', 'en', 'email', 'Hi {{name}}, attached is the product literature we discussed ({{reference}}). We''d be glad to arrange an in-service for your team. What dates work best?', 130),
  ('Literatura e in-service', 'es', 'email', 'Hola {{name}}, le comparto la literatura del producto que comentamos ({{reference}}). Con gusto organizamos un in-service para su equipo. ¿Qué fechas le funcionan?', 130),
  ('Partnership intro call', 'en', 'email', 'Hi {{name}}, thank you for reaching out about a partnership with Premier MedSource. I''d welcome a short call to learn about your portfolio and the territories you''re focused on.', 140),
  ('Candidate next step', 'en', 'any', 'Hi {{name}}, thank you for your interest in joining Premier MedSource. We''d like to set up a short conversation. What times work for you this week?', 150),
  ('Siguiente paso candidato', 'es', 'any', 'Hola {{name}}, gracias por su interés en unirse a Premier MedSource. Nos gustaría platicar brevemente. ¿Qué horarios le funcionan esta semana?', 150)
on conflict (name, language) do update set body = excluded.body, channel = excluded.channel, sort = excluded.sort, active = true;

-- ---------------------------------------------------------------------
-- 6. Refill plans are a home-care feature: pause any that exist.
--    (The table stays, nothing is deleted.)
-- ---------------------------------------------------------------------
update public.refill_plans set active = false where active;
