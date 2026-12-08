# Premier MedSource: sitio web + portal

Sitio y portal para **Premier MedSource LLC**, distribuidor quirúrgico regional (El Paso y San Antonio, TX) para hospitales, centros quirúrgicos y consultorios. Construido a partir de las respuestas de Lucy Mendoza (EMO) al cuestionario del sitio. Lucy aprueba el sitio.

**Stack:** Next.js 16 (App Router) · Tailwind CSS 4 · Supabase (Postgres, Auth, Realtime).

## Sitio público (inglés en `/`, español en `/es`)
Historia: **Products | Partnerships | Performance**. Paleta marfil, blanco, nude y dorado discreto, con el logo dorado de Premier MedSource.

| Página | Ruta |
|---|---|
| Inicio: CTA principal **Discover Premier**, LinkedIn de Savanna, tres entradas por público, especialidades, “I want to use this”, ejemplos anónimos | `/` |
| Cirujanos y consultorios | `/surgeons-practices` |
| Hospitales y centros quirúrgicos | `/hospitals-surgery-centers` |
| Fabricantes aliados | `/manufacturing-partners` |
| Especialidades (7) con categorías y formulario | `/specialties`, `/specialties/[slug]` |
| About centrado en Savanna + video *Discover Premier* | `/about` (`#discover`) |
| FAQ con las preguntas de compradores | `/faq` |
| Join Our Team (reclutamiento de reps) | `/careers` |
| Connect With Us | `/contact` |
| Privacidad | `/privacy` |

Sin precios, sin logins de clientes y sin nombres de clientes. Las URL viejas del sitio de equipo médico redirigen (301) a la página nueva más cercana (`next.config.ts`).

**Formularios:** cada solicitud se guarda con **área** (`audience`: surgeon_practice, hospital_asc, manufacturer, candidate), **especialidades** y **tipo** (product_inquiry, availability, case_support, evaluation, partnership, job_application, contact). Referencias `PM-1001`…

## Portal `/portal`
- **Requests by area** en el menú: una vista por área (cirujanos, hospitales, fabricantes, careers) con sus propias pestañas por tipo y conteo de nuevas.
- **By specialty:** una tarjeta por especialidad con totales, abiertas, y desglose por área y tipo.
- **Dashboard:** KPIs, “By area”, “By request type”, “By specialty”, gráficas y últimas solicitudes.
- **Ficha:** área, especialidad, facility, producto, fecha del caso (o datos del candidato), estado, responsable, checklist (literatura → precio → comité → aprobación → caso → PO), agenda y plantillas.
- Pipeline filtrable por área, calendario (casos, in-services, demos, entrevistas, eventos), directorio de **Accounts**, plantillas, analíticas propias, ayuda “?” en español y resumen diario por correo.
- Correos por **Google Apps Script** (`apps-script/Code.gs`), sin proveedor de pago.

## Configuración
1. Supabase → SQL Editor, en orden: `supabase/migrations/0001_init.sql`, `0002_crm.sql`, **`0003_medsource.sql`**. Opcional para presentar: `supabase/demo_seed.sql` (20 solicitudes ficticias marcadas `demo`; el archivo trae cómo borrarlas).
2. Acceso al portal: invitar en Authentication → Users y agregar a `staff` (`supabase/add_staff.sql`).
3. Variables: ver `.env.example`. Nueva opcional: `NEXT_PUBLIC_DISCOVER_VIDEO_URL` (video de Savanna).

## Pendiente del cliente (marcado `PENDING` en `lib/site.ts` y `lib/content.ts`)
- Teléfono, correo y dirección públicos (mientras tanto el sitio usa el formulario).
- URL real del LinkedIn de Savanna y de la empresa.
- Video *Discover Premier* y retratos de la sesión con la fundadora (hoy se usa la foto existente).
- Bio final de Savanna, portafolio exacto por especialidad, fotos de producto y equipo.
- Revisión legal del aviso de privacidad.

## Estructura
```
app/(site)/[lang]/…     sitio público (en/es)
app/(portal)/portal/…   portal privado
app/api/leads           formularios → Supabase (service role)
lib/content.ts          todo el texto (públicos, especialidades, FAQ, About, Careers)
lib/labels.ts           etiquetas de áreas, tipos y especialidades para portal y correos
lib/site.ts             datos del negocio
supabase/               migraciones SQL, alta de personal y datos demo
```
