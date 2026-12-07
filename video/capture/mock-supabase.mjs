// Minimal in-memory stand-in for Supabase (PostgREST + Auth) with FAKE demo data.
// Only for local screenshots. Supports the query features the portal uses.
import http from "node:http";
import crypto from "node:crypto";

const PORT = 54321;
const NOW = Date.now();
const DAY = 864e5;
const iso = (ms) => new Date(ms).toISOString();
const dateOnly = (ms) => new Date(ms - 7 * 3600e3).toISOString().slice(0, 10); // El Paso-ish
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const uuid = () => crypto.randomUUID();

const USER = { email: "demo@premiermedical.example", name: "Savanna Demo" };
const staff = [
  { email: USER.email, full_name: "Savanna Gutierrez", role: "admin", active: true, created_at: iso(NOW - 90 * DAY) },
  { email: "andrea@premiermedical.example", full_name: "Andrea Ríos", role: "staff", active: true, created_at: iso(NOW - 80 * DAY) },
  { email: "marco@premiermedical.example", full_name: "Marco Villa", role: "staff", active: true, created_at: iso(NOW - 60 * DAY) },
];

const NAMES = ["María Delgado", "José Ramírez", "Linda Carter", "Rosa Hernández", "Carlos Muñoz", "Patricia Ochoa", "Robert Miller", "Guadalupe Torres", "Elena Castillo", "Daniel Ortega", "Susan Brooks", "Alma Reyes", "Javier Salinas", "Teresa Navarro", "Frank Lewis", "Lucía Morales", "Héctor Ibarra", "Gloria Medina", "Anthony Pérez", "Verónica Luna", "Raúl Domínguez", "Carmen Vega", "Michael Flores", "Silvia Acosta", "Ernesto Cruz", "Yolanda Ríos", "Kevin Ward", "Beatriz Soto", "Arturo Lozano", "Diana Fuentes", "Ramón Aguilar", "Norma Estrada"];
const PRODUCTS = ["incontinence-supplies", "mobility-aids", "bathroom-safety", "hospital-beds", "daily-living"];
const TYPES = ["supplies", "supplies", "supplies", "equipment", "equipment", "coverage", "referral", "phone", "walk_in", "contact"];
const STATUSES = ["new", "new", "new", "contacted", "contacted", "verifying", "verifying", "ordered", "delivered", "delivered", "delivered", "lost"];
const ZIPS = ["79936", "79938", "79928", "79912", "79925", "79907", "79927", "79932", "79835"];
const PLANS = ["Medicaid (Superior)", "Medicare", "Molina", "Humana Medicare Adv.", "Private pay", null];
const SOURCES = ["website", "website", "website", "website", "phone", "referral", "walk_in"];

const referrers = [
  { name: "Desert Sun Family Clinic", kind: "clinic", contact_name: "Front desk · Irene" },
  { name: "Dr. Ana Villalobos, MD", kind: "physician", contact_name: "Nurse Paola" },
  { name: "Franklin Mountain Home Health", kind: "home_health", contact_name: "Case mgr. Luis" },
  { name: "Sun City Hospice Partners", kind: "hospice", contact_name: "Coordinator Kim" },
  { name: "Eastside Rehab Center", kind: "hospital", contact_name: "Discharge planner Ruth" },
  { name: "Mesa Vista Case Management", kind: "case_manager", contact_name: "Gabriela" },
].map((r, i) => ({ id: uuid(), created_at: iso(NOW - (100 - i) * DAY), phone: `(915) 555-01${10 + i}`, fax: `(915) 555-02${10 + i}`, email: null, address: "El Paso, TX", notes: i === 0 ? "Sends orders by fax on Tuesdays." : null, active: true, ...r }));

let ref = 1100;
const leads = NAMES.map((full_name, i) => {
  const age = i < 4 ? i * 0.12 + 0.02 : rnd() * 40;
  const created = NOW - age * DAY;
  const type = i === 0 ? "supplies" : i === 1 ? "referral" : pick(TYPES);
  const status = i < 3 ? "new" : pick(STATUSES);
  const es = rnd() < 0.55;
  const first = full_name.split(" ")[0].toLowerCase().normalize("NFD").replace(/[^a-z]/g, "");
  return {
    id: uuid(), reference: `PMS-${ref + i}`, created_at: iso(created), updated_at: iso(created + 3600e3),
    type, status, priority: i % 5 === 0 ? "high" : "normal",
    assigned_to: status === "new" ? null : pick(staff).email,
    next_follow_up: ["contacted", "verifying", "ordered"].includes(status) ? dateOnly(NOW + Math.round(rnd() * 8 - 2) * DAY) : null,
    estimated_value: Math.round(80 + rnd() * 900), recurring: type === "supplies" && rnd() < 0.6, tags: [], lost_reason: status === "lost" ? "Went with mail-order" : null,
    full_name, phone: `(915) 555-${String(1000 + Math.floor(rnd() * 8999))}`, email: rnd() < 0.6 ? `${first}@example.com` : null,
    preferred_contact: pick(["call", "text", "whatsapp", "email"]), language: es ? "es" : "en", zip: pick(ZIPS),
    for_whom: pick(["self", "family", "family", "client"]),
    products: type === "supplies" ? ["incontinence-supplies"] : type === "equipment" ? [pick(PRODUCTS.slice(1))] : [pick(PRODUCTS)],
    payment_preference: pick(["insurance", "insurance", "private", "unsure"]), insurance_plan: pick(PLANS),
    organization: type === "referral" ? pick(referrers).name : null, referrer_role: type === "referral" ? "Case manager" : null,
    message: es ? "Necesito pañales talla L para mi mamá, entrega a domicilio." : "Looking for a shower chair and grab bars for my dad.",
    consent: true, source: type === "phone" ? "phone" : type === "walk_in" ? "walk_in" : type === "referral" ? "referral" : pick(SOURCES),
    page_path: es ? "/es/request" : "/request", landing_page: es ? "/es" : "/", referrer: pick(["google.com", "facebook.com", null]),
    utm_source: pick([null, null, "google", "facebook"]), utm_medium: null, utm_campaign: null, session_id: null,
    referrer_id: type === "referral" ? pick(referrers).id : null,
  };
});
// Hero lead used on the detail screen
const hero = leads[3];
Object.assign(hero, { full_name: "Rosa Hernández", status: "verifying", type: "supplies", products: ["incontinence-supplies", "bathroom-safety"], language: "es", priority: "high", assigned_to: "andrea@premiermedical.example", next_follow_up: dateOnly(NOW + DAY), recurring: true, tags: ["talla-L", "medicaid"], insurance_plan: "Medicaid (Superior)", referrer_id: referrers[0].id, estimated_value: 240, email: "rosa.h@example.com", source: "website", referrer: "google.com", utm_source: "google", page_path: "/es/request", landing_page: "/es" });

let actId = 1;
const lead_activities = [];
for (const l of leads) lead_activities.push({ id: actId++, lead_id: l.id, created_at: l.created_at, author_email: null, kind: "created", body: `Lead created from ${l.source}`, from_status: null, to_status: null });
const H = Date.parse(hero.created_at);
lead_activities.push(
  { id: actId++, lead_id: hero.id, created_at: iso(H + 2 * 3600e3), author_email: "andrea@premiermedical.example", kind: "call", body: "Spoke with daughter. Needs briefs size L, 2 cases/month.", from_status: null, to_status: null },
  { id: actId++, lead_id: hero.id, created_at: iso(H + 2.1 * 3600e3), author_email: "andrea@premiermedical.example", kind: "status", body: null, from_status: "new", to_status: "contacted" },
  { id: actId++, lead_id: hero.id, created_at: iso(H + 26 * 3600e3), author_email: "andrea@premiermedical.example", kind: "whatsapp", body: "Faltan documentos — sent template", from_status: null, to_status: null },
  { id: actId++, lead_id: hero.id, created_at: iso(H + 27 * 3600e3), author_email: "andrea@premiermedical.example", kind: "status", body: null, from_status: "contacted", to_status: "verifying" },
  { id: actId++, lead_id: hero.id, created_at: iso(H + 30 * 3600e3), author_email: USER.email, kind: "note", body: "Clinic confirmed they will fax the order Tuesday.", from_status: null, to_status: null },
);

const lead_documents = [
  ["Prescription / order from doctor", "requested"], ["Insurance eligibility verified", "received"], ["Prior authorization", "needed"], ["Physician notes / CMN", "not_needed"], ["Signed delivery ticket (proof of delivery)", "needed"],
].map(([name, status], i) => ({ id: i + 1, lead_id: hero.id, name, status, note: null, updated_at: iso(NOW), updated_by: status === "needed" ? null : "andrea@premiermedical.example" }));

const atDay = (d, h, m = 0) => { const x = new Date(NOW + d * DAY); x.setUTCHours(h + 7, m, 0, 0); return x.toISOString(); };
const evs = [
  [0, 10, "Delivery · Rosa Hernández", "delivery", hero.id], [0, 14, "Pickup wheelchair · J. Ramírez", "pickup", leads[1].id], [1, 9, "Follow-up call · Linda Carter", "follow_up", leads[2].id],
  [2, 11, "Delivery hospital bed · C. Muñoz", "delivery", leads[4].id], [3, 15, "Home visit · fitting", "appointment", leads[5].id], [5, 9, "Health fair · Eastside Rec Center", "event", null],
  [6, 10, "Delivery · G. Torres", "delivery", leads[7].id], [8, 13, "Delivery · E. Castillo", "delivery", leads[8].id], [-2, 10, "Delivery · D. Ortega", "delivery", leads[9].id],
  [-4, 12, "Pickup walker", "pickup", leads[10].id], [10, 11, "Clinic lunch & learn · Desert Sun", "event", null], [12, 10, "Delivery · A. Reyes", "delivery", leads[11].id],
  [15, 9, "Delivery · T. Navarro", "delivery", leads[13].id], [-8, 14, "Appointment · bath bench", "appointment", leads[14].id], [18, 10, "Delivery · L. Morales", "delivery", leads[15].id],
];
const events = evs.map(([d, h, title, kind, lead_id]) => ({ id: uuid(), created_at: iso(NOW - 5 * DAY), created_by: USER.email, title, kind, starts_at: atDay(d, h), ends_at: null, all_day: false, status: d < 0 ? "done" : "scheduled", lead_id, assigned_to: pick(staff).email, location: kind === "event" ? "El Paso" : null, notes: null }));

const refill_plans = [
  [hero, 2, "2 cases briefs L + wipes"], [leads[7], -1, "1 case pull-ups M"], [leads[8], 0, "Underpads + gloves"], [leads[12], 4, "2 cases briefs XL"], [leads[16], 6, "Pull-ups L, 3 packs"],
  [leads[19], 11, "Briefs M + barrier cream"], [leads[21], 15, "Underpads 30x36"], [leads[24], 20, "Briefs L"], [leads[27], 26, "Pull-ups S + wipes"],
].map(([l, d, quantity]) => ({ id: uuid(), created_at: iso(NOW - 40 * DAY), lead_id: l.id, products: ["incontinence-supplies"], quantity, interval_days: 30, next_date: dateOnly(NOW + d * DAY), reminder_days_before: 3, last_reminded_at: null, active: true, notes: null }));

const document_templates = ["Prescription / order from doctor", "Insurance eligibility verified", "Prior authorization", "Physician notes / CMN", "Signed delivery ticket (proof of delivery)"].map((name, i) => ({ id: i + 1, name, sort: (i + 1) * 10, active: true }));
const message_templates = [
  ["Primer contacto", "es", "Hola {{name}}, le saluda Premier Medical Supply en El Paso. Recibimos su solicitud {{reference}}. ¿Le parece si le llamamos hoy para confirmar lo que necesita?", 10],
  ["First contact", "en", "Hi {{name}}, this is Premier Medical Supply in El Paso. We received your request {{reference}}. Is now a good time for a quick call to confirm what you need?", 10],
  ["Faltan documentos", "es", "Hola {{name}}, para avanzar con su pedido {{reference}} necesitamos la orden de su doctor. Si nos da el nombre del consultorio, nosotros la pedimos.", 20],
  ["Missing paperwork", "en", "Hi {{name}}, to move forward with {{reference}} we need the order from your doctor. Share the office name and we will request it for you.", 20],
  ["Confirmar entrega", "es", "Hola {{name}}, su entrega está programada para el {{date}}. Responda este mensaje si necesita cambiar el horario.", 30],
  ["Delivery confirmation", "en", "Hi {{name}}, your delivery is scheduled for {{date}}. Reply here if you need to change the time.", 30],
  ["Recordatorio de resurtido", "es", "Hola {{name}}, se acerca la fecha de su próximo pedido ({{date}}). ¿Le enviamos lo mismo de siempre?", 40],
  ["Refill reminder", "en", "Hi {{name}}, your next order is coming up ({{date}}). Should we send the usual?", 40],
].map(([name, language, body, sort], i) => ({ id: i + 1, name, language, channel: "any", body, sort, active: true }));

const DB = { staff, leads, lead_activities, referrers, events, refill_plans, document_templates, lead_documents, message_templates, page_events: [] };
const FK = { leads: { table: "leads", key: "lead_id" } };

// ---------- RPCs (synthetic analytics) ----------
function trafficDaily(days) {
  const out = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = dateOnly(NOW - i * DAY);
    const dow = new Date(d + "T12:00:00Z").getUTCDay();
    const base = 38 + (days - i) * 0.9 + (dow === 0 || dow === 6 ? -12 : 6) + Math.round(Math.sin(i * 1.7) * 7);
    const sessions = Math.max(8, Math.round(base));
    const lc = leads.filter((l) => dateOnly(Date.parse(l.created_at)) === d).length;
    out.push({ day: d, pageviews: Math.round(sessions * 2.6), sessions, leads: lc });
  }
  return out;
}
const BREAK = {
  path: [["/", 612], ["/es", 488], ["/products/incontinence-supplies", 233], ["/es/products/incontinence-supplies", 201], ["/request", 176], ["/insurance", 121], ["/faq", 97], ["/service-areas/horizon-city", 54]],
  referrer_host: [["(direct / none)", 702], ["google.com", 611], ["facebook.com", 143], ["maps.google.com", 96], ["bing.com", 21]],
  utm_source: [["(direct / none)", 1210], ["google", 214], ["facebook", 102], ["flyer-qr", 37]],
  device: [["mobile", 1034], ["desktop", 456], ["tablet", 73]],
  city: [["El Paso", 1122], ["Horizon City", 141], ["Socorro", 88], ["Sunland Park", 46], ["Canutillo", 31]],
  lang: [["es", 812], ["en", 751]],
  country: [["US", 1490], ["MX", 73]],
};
const RPC = {
  portal_traffic_daily: (a) => trafficDaily(a.p_days ?? 30),
  portal_breakdown: (a) => (BREAK[a.p_dimension] ?? []).slice(0, a.p_limit ?? 10).map(([label, total]) => ({ label, total })),
  portal_event_counts: () => [{ name: "call_click", total: 164 }, { name: "lead_submit", total: 41 }, { name: "text_click", total: 38 }, { name: "directions_click", total: 29 }, { name: "email_click", total: 9 }],
  seed_lead_documents: () => null,
};

// ---------- filters ----------
const unq = (v) => v.replace(/^"|"$/g, "");
function parseList(v) { return v.replace(/^\(|\)$/g, "").split(",").map(unq); }
function cmp(a, b) { if (a == null) return b == null ? 0 : 1; if (b == null) return -1; return a < b ? -1 : a > b ? 1 : 0; }
function test(row, col, expr) {
  let neg = false;
  if (expr.startsWith("not.")) { neg = true; expr = expr.slice(4); }
  const dot = expr.indexOf(".");
  const op = expr.slice(0, dot), raw = expr.slice(dot + 1);
  const v = row[col];
  let r;
  const num = (x) => (typeof v === "number" ? Number(x) : x === "true" ? true : x === "false" ? false : x);
  switch (op) {
    case "eq": r = String(v) === raw; break;
    case "neq": r = String(v) !== raw; break;
    case "gt": r = v != null && cmp(v, num(raw)) > 0; break;
    case "gte": r = v != null && cmp(v, num(raw)) >= 0; break;
    case "lt": r = v != null && cmp(v, num(raw)) < 0; break;
    case "lte": r = v != null && cmp(v, num(raw)) <= 0; break;
    case "in": r = parseList(raw).includes(String(v)); break;
    case "is": r = raw === "null" ? v == null : raw === "true" ? v === true : v === false; break;
    case "ilike": case "like": { const re = new RegExp("^" + raw.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/%/g, ".*") + "$", "i"); r = v != null && re.test(String(v)); break; }
    case "cs": r = Array.isArray(v) && parseList(raw.replace(/^\{|\}$/g, "")).every((x) => v.includes(x)); break;
    default: r = true;
  }
  return neg ? !r : r;
}
function testOr(row, expr) {
  const inner = expr.replace(/^\(|\)$/g, "");
  return inner.split(",").some((part) => { const i = part.indexOf("."); return test(row, part.slice(0, i), part.slice(i + 1)); });
}
function project(row, select) {
  if (!select || select === "*") return { ...row };
  const out = {};
  let depth = 0, cur = "", parts = [];
  for (const c of select) { if (c === "(") depth++; if (c === ")") depth--; if (c === "," && depth === 0) { parts.push(cur.trim()); cur = ""; } else cur += c; }
  if (cur.trim()) parts.push(cur.trim());
  for (const p of parts) {
    const m = p.match(/^(\w+)\((.*)\)$/);
    if (p === "*") Object.assign(out, row);
    else if (m && FK[m[1]]) { const f = FK[m[1]]; const t = DB[f.table].find((x) => x.id === row[f.key]); out[m[1]] = t ? project(t, m[2]) : null; }
    else out[p] = row[p] ?? null;
  }
  return out;
}

function query(table, params) {
  let rows = DB[table].slice();
  for (const [k, v] of params) {
    if (["select", "order", "limit", "offset", "columns", "on_conflict"].includes(k)) continue;
    if (k === "or") rows = rows.filter((r) => testOr(r, v));
    else rows = rows.filter((r) => test(r, k, v));
  }
  return rows;
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "*", "Access-Control-Expose-Headers": "Content-Range", ...headers });
  res.end(body === undefined ? "" : JSON.stringify(body));
}
const b64u = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
function session() {
  const exp = Math.floor(NOW / 1000) + 3600 * 24 * 30;
  const user = { id: "00000000-0000-4000-8000-000000000001", aud: "authenticated", role: "authenticated", email: USER.email, app_metadata: { provider: "email" }, user_metadata: {}, created_at: iso(NOW - 90 * DAY) };
  const access_token = `${b64u({ alg: "HS256", typ: "JWT" })}.${b64u({ sub: user.id, email: USER.email, role: "authenticated", aud: "authenticated", exp })}.c2ln`;
  return { access_token, token_type: "bearer", expires_in: 3600 * 24 * 30, expires_at: exp, refresh_token: "demo-refresh", user };
}

http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 204);
  const url = new URL(req.url, "http://x");
  let body = "";
  for await (const c of req) body += c;
  const json = body ? JSON.parse(body) : null;
  const p = url.pathname;

  if (p.startsWith("/auth/v1/")) {
    if (p === "/auth/v1/user") return send(res, 200, session().user);
    if (p === "/auth/v1/token") return send(res, 200, session());
    if (p === "/auth/v1/logout") return send(res, 204);
    if (p === "/auth/v1/otp") return send(res, 200, {});
    return send(res, 200, {});
  }
  if (p.startsWith("/rest/v1/rpc/")) {
    const fn = p.split("/").pop();
    return send(res, 200, RPC[fn] ? RPC[fn](json ?? Object.fromEntries(url.searchParams)) : null);
  }
  if (p.startsWith("/rest/v1/")) {
    const table = p.slice(9);
    if (!DB[table]) return send(res, 404, { message: "no table " + table });
    const params = [...url.searchParams.entries()];
    const sp = url.searchParams;
    const prefer = req.headers.prefer || "";
    const objectMode = (req.headers.accept || "").includes("vnd.pgrst.object");
    if (req.method === "GET" || req.method === "HEAD") {
      let rows = query(table, params);
      if (sp.get("order")) {
        const ords = sp.get("order").split(",").map((o) => { const [c, dir] = o.split("."); return [c, dir === "desc" ? -1 : 1]; });
        rows.sort((a, b) => { for (const [c, d] of ords) { const x = cmp(a[c], b[c]) * d; if (x) return x; } return 0; });
      }
      const total = rows.length;
      const off = Number(sp.get("offset") || 0);
      if (sp.get("limit")) rows = rows.slice(off, off + Number(sp.get("limit")));
      else rows = rows.slice(off);
      const out = rows.map((r) => project(r, sp.get("select")));
      const range = `${off}-${off + Math.max(out.length - 1, 0)}/${prefer.includes("count=") ? total : "*"}`;
      if (req.method === "HEAD") return send(res, 200, undefined, { "Content-Range": range });
      if (objectMode) return out.length === 1 ? send(res, 200, out[0], { "Content-Range": range }) : send(res, 406, { code: "PGRST116", message: "JSON object requested, multiple (or no) rows returned", details: `${out.length} rows`, hint: null });
      return send(res, 200, out, { "Content-Range": range });
    }
    if (req.method === "POST") {
      const items = (Array.isArray(json) ? json : [json]).map((x) => ({ id: table === "leads" || table === "referrers" || table === "events" || table === "refill_plans" ? uuid() : Date.now() + Math.floor(rnd() * 1000), created_at: iso(Date.now()), ...x }));
      if (table === "leads") items.forEach((x) => Object.assign(x, { reference: `PMS-${ref++ + 100}`, status: x.status ?? "new", tags: x.tags ?? [], products: x.products ?? [], priority: "normal", updated_at: x.created_at }));
      DB[table].push(...items);
      const out = items.map((r) => project(r, sp.get("select")));
      return send(res, 201, objectMode ? out[0] : out);
    }
    if (req.method === "PATCH") {
      const rows = query(table, params);
      rows.forEach((r) => Object.assign(r, json));
      const out = rows.map((r) => project(r, sp.get("select")));
      return send(res, 200, objectMode ? out[0] : out);
    }
    if (req.method === "DELETE") {
      const rows = new Set(query(table, params));
      DB[table] = DB[table].filter((r) => !rows.has(r));
      return send(res, 204);
    }
  }
  if (p.startsWith("/realtime")) { res.writeHead(404); return res.end(); }
  send(res, 404, { message: "not found" });
}).listen(PORT, () => console.log("mock supabase on", PORT, "hero lead", hero.id));
