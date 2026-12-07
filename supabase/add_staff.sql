-- 1) Invite the person first: Supabase → Authentication → Users → "Invite user".
-- 2) Then allow them into /portal (use lowercase e-mails):
insert into public.staff (email, full_name, role) values
  ('owner@example.com', 'Savanna Gutierrez', 'admin')   -- CHANGE ME
on conflict (email) do update set role = excluded.role, active = true;

-- Optional sample data to preview the portal (delete afterwards):
-- insert into public.leads (type, full_name, phone, language, products, source)
-- values ('supplies', 'Test Lead', '9155550100', 'es', '{incontinence-supplies}', 'website');
