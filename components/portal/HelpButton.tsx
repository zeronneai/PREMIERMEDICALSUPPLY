"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Help = { title: string; intro: string; items: [string, string][] };

const GENERAL: [string, string][] = [
  ["Estados de un lead", "New (nadie lo ha contactado) → Contacted (ya hablaron) → Verifying (revisando seguro, receta o documentos) → Ordered (pedido hecho o entrega agendada) → Delivered (ganado). Lost = se cerró sin venta."],
  ["Folio PMS-1234", "Número único de cada solicitud. Es el mismo que le llega al cliente por correo, úsenlo al hablar con él."],
  ["Privacidad", "No escriban diagnósticos ni datos médicos en notas o mensajes. Eso va en su sistema clínico o de facturación."],
];

const HELP: [RegExp, Help][] = [
  [/^\/portal$/, {
    title: "Dashboard",
    intro: "Lo más importante del día de un vistazo.",
    items: [
      ["Needs first contact", "Solicitudes en estado New. La meta es llamarles el mismo día."],
      ["Follow-ups due", "Leads con fecha de seguimiento de hoy o atrasada."],
      ["Requests · 30 days", "Solicitudes de los últimos 30 días y el % contra los 30 anteriores."],
      ["Website visitors", "Visitantes del sitio (de Vercel si está conectado)."],
      ["Visit → request", "De cada 100 visitas, cuántas terminan en solicitud o llamada."],
    ],
  }],
  [/^\/portal\/leads\/new/, {
    title: "Log a call",
    intro: "Para registrar pedidos que llegan por teléfono, WhatsApp o en persona, y que todo quede en un solo lugar.",
    items: [["Tipo", "Phone call o Walk-in según cómo llegó."], ["Después de guardar", "Se abre la ficha para darle seguimiento como cualquier otro lead."]],
  }],
  [/^\/portal\/leads\/[^/]+$/, {
    title: "Ficha del lead",
    intro: "Todo sobre una solicitud: datos, seguimiento, agenda, documentos y resurtidos.",
    items: [
      ["Botones Call / Text / WhatsApp", "Abren tu teléfono o WhatsApp con el número ya puesto."],
      ["Quick message", "Elige una plantilla, ajústala y mándala. Queda registrada en Activity."],
      ["Activity", "Notas y llamadas. Los cambios de estado y de responsable se anotan solos."],
      ["Manage", "Estado, prioridad, responsable (Owner), fecha de seguimiento, valor estimado y etiquetas. Presiona Save changes."],
      ["Schedule", "Agenda entregas, recolecciones o citas de este cliente. Aparecen en el Calendar."],
      ["Documents", "Checklist de lo que falta antes de pedir (receta, seguro, autorización…). Solo marca el estado, no se suben archivos."],
      ["Refills", "Si el cliente compra cada mes, pon la próxima fecha y cada cuántos días. Mark delivered mueve la fecha sola."],
      ["Referred by", "El doctor o clínica que lo mandó (del directorio de Referrers)."],
      ["Where they came from", "Página, sitio o campaña de donde llegó al sitio web."],
    ],
  }],
  [/^\/portal\/leads/, {
    title: "Inbox",
    intro: "Todas las solicitudes, las más nuevas arriba.",
    items: [["Filtros", "Busca por nombre, teléfono o folio; filtra por estado, tipo o seguimientos vencidos."], ["Export CSV", "Descarga la lista filtrada para Excel."], ["Punto rojo", "Llegó una nueva solicitud en este momento."]],
  }],
  [/^\/portal\/pipeline/, {
    title: "Pipeline",
    intro: "Tablero por etapas. Arrastra una tarjeta a otra columna para cambiar su estado (en celular usa el selector de la tarjeta).",
    items: [["Columnas", "Cada columna es un estado. Lo ideal es que New esté casi vacía."]],
  }],
  [/^\/portal\/calendar/, {
    title: "Calendar",
    intro: "Entregas, recolecciones, citas, ferias o eventos, seguimientos y resurtidos en un solo calendario (hora de El Paso).",
    items: [
      ["Colores", "Verde azulado = entrega, ámbar = seguimiento, verde = resurtido, rojo = evento."],
      ["Next 2 weeks", "Lista de lo que viene. Marca Done o Cancel."],
      ["Add to calendar", "Para eventos que no son de un cliente (ferias de salud, visitas a clínicas, juntas). Las entregas se agendan desde la ficha del lead."],
    ],
  }],
  [/^\/portal\/refills/, {
    title: "Refills",
    intro: "Clientes que reciben producto cada cierto tiempo (por ejemplo pañales cada mes).",
    items: [["Overdue / This week / Later", "Atrasados, esta semana y después."], ["Delivered", "Marca la entrega y calcula la siguiente fecha."], ["Recordatorio", "El correo diario avisa al equipo unos días antes de cada fecha."]],
  }],
  [/^\/portal\/referrers/, {
    title: "Referrers",
    intro: "Directorio de doctores, clínicas, hospitales, home health, hospice y case managers que les mandan clientes.",
    items: [["Números", "Cuántos referidos mandó cada uno y cuántos se entregaron."], ["Ligar un lead", "En la ficha del lead, sección Referred by."]],
  }],
  [/^\/portal\/templates/, {
    title: "Templates",
    intro: "Mensajes listos para WhatsApp, SMS o correo en español e inglés.",
    items: [["Variables", "{{name}} se cambia por el nombre, {{reference}} por el folio y {{date}} por la fecha del próximo resurtido."], ["Orden", "El número define en qué orden aparecen."]],
  }],
  [/^\/portal\/analytics/, {
    title: "Analytics",
    intro: "Cómo le va al sitio web.",
    items: [
      ["Vercel Analytics", "Visitantes y páginas oficiales de Vercel. La velocidad del sitio está en Open in Vercel."],
      ["Portal analytics", "Medición propia: cuántos tocaron Llamar, mandaron formularios y la conversión."],
      ["Referring sites", "De qué sitios llegan (Google, Facebook…)."],
      ["Campaigns", "Si un anuncio o publicación lleva ?utm_source=…, aquí se ve cuántos llegaron por él."],
    ],
  }],
  [/^\/portal\/team/, {
    title: "Team",
    intro: "Quién puede entrar al portal (solo admins ven esta pantalla).",
    items: [["Agregar a alguien", "Agrégalo aquí y luego invítalo en Supabase → Authentication → Users con el mismo correo."], ["Admin", "Puede administrar el equipo y borrar leads."]],
  }],
];

export function HelpButton() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const help = HELP.find(([re]) => re.test(path))?.[1] ?? HELP[0][1];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Help: what is on this page"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-xl font-bold text-white shadow-lg shadow-black/20 transition hover:scale-105 hover:bg-teal-deep"
      >
        ?
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={`Ayuda: ${help.title}`}>
          <button className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" aria-label="Close help" onClick={() => setOpen(false)} />
          <aside className="relative h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-deep">Ayuda</p>
                <h2 className="h-display mt-1 text-2xl">{help.title}</h2>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 text-muted hover:bg-cream" aria-label="Close">✕</button>
            </div>
            <p className="mt-3 text-ink-soft">{help.intro}</p>
            <dl className="mt-6 space-y-4">
              {help.items.map(([k, v]) => (
                <div key={k} className="rounded-xl bg-cream p-4">
                  <dt className="text-sm font-semibold text-ink">{k}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-xs font-bold uppercase tracking-wider text-muted">En todo el portal</p>
            <dl className="mt-3 space-y-3">
              {GENERAL.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm font-semibold text-ink">{k}</dt>
                  <dd className="mt-0.5 text-sm text-ink-soft">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      )}
    </>
  );
}
