# Premier Medical Supply: sitio web + portal CRM

Propuesta para **Premier Medical Supply, LLC** (El Paso, TX): un sitio bilingüe (EN/ES) optimizado para SEO local que capta solicitudes, y un **/portal** privado donde el equipo, que trabaja de forma remota, ve y gestiona cada lead con su pipeline y las analíticas del sitio.

**Stack:** Next.js 16 (App Router) · Tailwind CSS 4 · Supabase (Postgres, Auth, Realtime) · listo para Vercel.

---

## Qué incluye

### Sitio público (inglés en `/`, español en `/es`)
| Página | Ruta |
|---|---|
| Inicio | `/` · `/es` |
| Catálogo y 5 categorías | `/products`, `/products/incontinence-supplies`, `mobility-aids`, `bathroom-safety`, `hospital-beds`, `daily-living` |
| Solicitud / requisición | `/request` |
| Revisión de cobertura de seguro | `/insurance` |
| Referencias de médicos y hospitales | `/referrals` |
| Preguntas frecuentes (con FAQPage schema) | `/faq` |
| Guías para cuidadores (3 artículos) | `/guides`, `/guides/[slug]` |
| Páginas locales de SEO (6 ciudades) | `/service-areas`, `/service-areas/el-paso`, `horizon-city`, `socorro`, `san-elizario`, `canutillo`, `sunland-park` |
| Nosotros, con sección de la dueña | `/about` |
| Contacto con mapa | `/contact` |
| Privacidad | `/privacy` |

**SEO:** metadatos por página, canonical + `hreflang` en-US/es-US, `sitemap.xml` con alternativas de idioma, `robots.txt`, JSON-LD (`MedicalBusiness`/`Store` con NAP, horario, NPI, área de servicio y catálogo; `FAQPage`, `BreadcrumbList`, `Article`, `Service`, `Person`), favicon e iconos, y botones fijos de *Llamar* y *Solicitar* en móvil.

**Captación:** un mismo formulario inteligente sirve para 5 tipos de solicitud (pedido de productos, equipo, cobertura, referencia médica, pregunta). Guarda la atribución (UTM, referrer, página de entrada), tiene honeypot y límite básico de envíos, y responde con un número de referencia (`PMS-1001`…).

### Portal `/portal` (privado)
- **Dashboard:** KPIs (pendientes de primer contacto, seguimientos vencidos, solicitudes de 30 días contra los 30 anteriores, visitas, conversión), gráficas diarias, últimas solicitudes y resumen del pipeline.
- **Bandeja (Inbox):** búsqueda, filtros por estado, tipo y seguimiento vencido, paginación y **exportar CSV**.
- **Ficha del lead:** botones de llamar, texto, WhatsApp y correo; estado, prioridad, responsable, fecha de seguimiento, valor estimado, etiquetas, cliente recurrente mensual; notas y línea de tiempo automática de cambios.
- **Pipeline:** tablero kanban con arrastrar y soltar (Nuevo → Contactado → Verificando → Pedido → Entregado / Perdido).
- **Analíticas propias:** visitas, páginas vistas, páginas top, sitios de referencia, campañas UTM, clics en *llamar*, ciudades, dispositivos e idioma. No usa cookies ni guarda IP, y respeta Do Not Track / GPC.
- **Vercel Web Analytics + Speed Insights** activados en el sitio; el portal muestra visitantes, páginas, referidos, países y dispositivos de Vercel (API pública de Web Analytics, con `VERCEL_API_TOKEN` y `VERCEL_PROJECT_ID`) y el resumen diario incluye las visitas de ayer. La velocidad (Speed Insights) se ve en el dashboard de Vercel.
- **Registrar llamada:** para meter al sistema los pedidos que llegan por teléfono o en persona.
- **Calendario:** vista mensual con entregas, recolecciones, citas, eventos/ferias, seguimientos y resurtidos; agenda de las próximas 2 semanas.
- **Resurtidos:** planes recurrentes (cada X días) con "Entregado" que mueve la siguiente fecha; atrasados, esta semana y después.
- **Documentos por lead:** checklist editable (orden del doctor, elegibilidad, autorización previa, notas/CMN, comprobante de entrega). *Es una suposición de cómo trabaja un DME; se ajusta en la tabla `document_templates`.* Solo guarda el estado, no los archivos.
- **Directorio de referidores:** doctores, clínicas, hospitales, home health y case managers, con cuántos referidos y cuántos se entregaron.
- **Plantillas de mensajes** (ES/EN) con `{{name}}`, `{{reference}}` y `{{date}}`; se mandan por WhatsApp, SMS o correo desde la ficha y quedan en la línea de tiempo.
- **Pregúntale al portal:** asistente con Claude (opcional, `ANTHROPIC_API_KEY`) que responde con un resumen sin nombres, teléfonos ni mensajes.
- **Resumen diario por correo** (cron de Vercel, 7–8 AM El Paso): leads nuevos, sin contactar, seguimientos, agenda del día y resurtidos próximos. Solo folios.
- **Equipo** (solo admin): quién tiene acceso.
- **Tiempo real:** aviso instantáneo cuando entra una solicitud nueva.
- Correos por **Google Apps Script** (MailApp, sin Sheets ni proveedor de pago): confirmación al cliente con su folio y aviso al equipo, **sin datos de salud**. Código del script en `apps-script/Code.gs`.

---

## Configuración (lo que tienes que hacer tú)

1. **Supabase**
   1. Crea un proyecto en https://supabase.com.
   2. SQL Editor → pega y ejecuta `supabase/migrations/0001_init.sql` y después `supabase/migrations/0002_crm.sql`.
   3. Authentication → Providers → Email: deja Email activo y **desactiva "Allow new users to sign up"**.
   4. Authentication → URL Configuration: *Site URL* = tu dominio; agrega `https://TU-DOMINIO/portal/auth/callback` a *Redirect URLs*.
   5. Authentication → Users → **Invite user** con el correo de Savanna y de cada persona del equipo.
   6. Edita y ejecuta `supabase/add_staff.sql` para darles acceso al portal (la primera persona como `admin`).
2. **Vercel**
   1. Importa el repo `zeronneai/PREMIERMEDICALSUPPLY`; el framework es Next.js y no hay que cambiar nada.
   2. Agrega las variables de `.env.example`: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `APPS_SCRIPT_URL`, `APPS_SCRIPT_SECRET`, `LEAD_NOTIFY_TO`, `CRON_SECRET` y opcionalmente `ANTHROPIC_API_KEY`.
   3. Deploy, y conecta el dominio.
3. **Google:** verifica el dominio en Search Console (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`), envía `/sitemap.xml` y enlaza el sitio desde el **Perfil de Negocio de Google** y desde Facebook.

### Desarrollo local
```bash
cp .env.example .env.local   # llena los valores
npm install
npm run dev                  # http://localhost:3000  ·  portal: /portal
```

---

## Contenido por confirmar con el cliente (marcado `PLACEHOLDER` en el código)
- **Dominio** (`lib/site.ts`, `.env`), **correo** y **horario** (puse lun–vie 9–5).
- Coordenadas exactas, y URLs de **Facebook** y **LinkedIn**.
- **Catálogo** y marcas exactas (`lib/content.ts`); se menciona Presto®, como en su portada de Facebook.
- **Radio de entrega** y ciudades (`areas` en `lib/content.ts`).
- **Biografía y cita de Savanna** (`/about`): es un borrador armado con su perfil público; que ella la revise. La foto viene recortada de la captura de LinkedIn, así que conviene pedir una en alta resolución.
- Qué **seguros aceptan realmente**. El sitio nunca promete cobertura, solo ofrece revisarla.
- Texto legal de privacidad: que lo revise su abogado.

Datos públicos usados: dirección 1545 Goodyear Dr Ste D, El Paso TX 79936; tel. (915) 594-3333; NPI 1467730366 (proveedor de DME y suministros médicos, registrado en 2011).

## HIPAA: lo que hay que saber
Un proveedor de DME que factura a seguros normalmente es una *entidad cubierta*. Un nombre + teléfono + "pide pañales para incontinencia" + nombre del seguro **puede ser PHI**. Lo que ya hace el sistema para reducir el riesgo:
- Pide solo lo mínimo: no pide fecha de nacimiento, diagnóstico, número de miembro ni recetas, y avisa en el formulario que no los incluyan.
- Las referencias médicas piden **solo los datos del referente**; los del paciente se reciben después por un canal seguro.
- RLS en todas las tablas: el público no puede leer nada, y solo el personal de la lista `staff` entra al portal.
- Las alertas por correo no llevan datos del paciente.
- Las analíticas son anónimas y no guardan IP.

**Antes de operar con datos reales:** firmar BAA con Supabase (requiere su plan Team + add-on HIPAA) y revisar la opción de BAA del hosting (Vercel lo ofrece en ciertos planes). Verifica las condiciones actuales de cada proveedor. Activa MFA para el equipo en Supabase y define una política de retención (hay un ejemplo con `pg_cron` al final de la migración).

## Análisis de competencia (resumen)
- **Locales** (Casa Medical, Sun Country Medical Equipment, Wheelchair & Walker Rentals): presencia web mínima o solo en directorios (MapQuest, BBB, Superpages). Casi nada en español y sin contenido útil.
- **Nacionales** (Lincare, Numotion): fuertes en oxígeno y sillas complejas, pero impersonales y sin páginas locales de El Paso.
- **Incontinencia en línea** (Aeroflow Urology, Byram, HCD, Shield HealthCare): dominan Google con guías tipo "cómo obtener productos de incontinencia con Texas Medicaid" y formularios de "verifica tu cobertura".

**Estrategia del sitio:** competir en lo local y bilingüe que ellos no cubren (páginas por ciudad y en español, entrega y armado a domicilio, trato humano), copiar lo que funciona a los nacionales (revisión de cobertura, guías evergreen, pedido recurrente) y abrir el canal B2B de referencias médicas.

## Estructura
```
app/(site)/[lang]/…     sitio público (en/es)
app/(portal)/portal/…   portal privado
app/api/leads           recibe formularios → Supabase (service role)
app/api/track           analíticas anónimas → Supabase
proxy.ts                rutas de idioma + sesión del portal
lib/content.ts          todo el texto editable (productos, FAQ, guías, zonas)
lib/site.ts             datos del negocio
supabase/               migración SQL + alta de personal
```
