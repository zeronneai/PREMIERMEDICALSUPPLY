"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Help = { title: string; intro: string; items: [string, string][] };

const GENERAL: [string, string][] = [
  ["Áreas", "Cada solicitud llega marcada con su área: Cirujanos y consultorios, Hospitales y centros quirúrgicos, Fabricantes o Careers (candidatos). En el menú, “Requests by area” abre la vista de cada una."],
  ["Estados", "New (sin contactar) → Contacted (ya hablaron) → In review (documentación, comité, evaluación o entrevista) → Approved (aprobado, PO, caso agendado u oferta) → Won (producto en uso, alianza firmada o contratación). Closed = se cerró sin resultado."],
  ["Referencia PM-1234", "Número único de cada solicitud. Es el mismo que recibe la persona por correo."],
  ["Privacidad", "No escriban información de pacientes en notas o mensajes."],
];

const HELP: [RegExp, Help][] = [
  [/^\/portal$/, {
    title: "Dashboard",
    intro: "Lo más importante del día de un vistazo.",
    items: [
      ["Needs first contact", "Solicitudes en estado New. La meta es contestar el mismo día."],
      ["By area / By request type / By specialty", "Cuántas solicitudes hay en cada área, tipo y especialidad. La etiqueta roja dice cuántas son nuevas. Toca una fila para abrir esa lista."],
      ["Follow-ups due", "Solicitudes con fecha de seguimiento de hoy o atrasada."],
      ["Visit → request", "De cada 100 visitas al sitio, cuántas terminan en solicitud."],
    ],
  }],
  [/^\/portal\/leads\/new/, {
    title: "Log a request",
    intro: "Para lo que llega por teléfono, mensaje al representante, correo, in-service o evento, y que todo quede en un solo lugar.",
    items: [["Área y tipo", "Elige a quién pertenece (cirujano, hospital, fabricante, candidato) y qué necesita. Así aparece en la vista correcta."], ["Después de guardar", "Se abre la ficha para darle seguimiento."]],
  }],
  [/^\/portal\/leads\/[^/]+$/, {
    title: "Ficha de la solicitud",
    intro: "Todo sobre una solicitud: quién es, qué necesita, seguimiento, agenda y checklist.",
    items: [
      ["Botones E-mail / Call / WhatsApp", "Abren tu correo o teléfono con el contacto ya puesto."],
      ["Quick message", "Elige una plantilla, ajústala y mándala. Queda registrada en Activity."],
      ["Manage", "Estado, prioridad, responsable (Owner), fecha de seguimiento, valor estimado y etiquetas. Presiona Save changes."],
      ["Schedule", "Agenda cobertura de casos, in-services, demos, juntas o entrevistas. Aparecen en el Calendar."],
      ["Checklist", "Los pasos de “quiero usar esto” a la orden de compra: literatura, precio con el fabricante, comité, aprobación, fecha del caso. Solo marca el estado."],
      ["Account", "Liga la solicitud con un hospital, centro, consultorio o fabricante del directorio Accounts."],
    ],
  }],
  [/^\/portal\/leads/, {
    title: "Solicitudes",
    intro: "Todas las solicitudes, ordenadas por área. Arriba eliges el área, abajo el tipo de solicitud.",
    items: [
      ["Barra de áreas", "All areas, Surgeons & practices, Hospitals & surgery centers, Manufacturing partners o Careers. Cada una muestra sus propias pestañas."],
      ["Pestañas de tipo", "Product inquiry, Facility availability, Case support, Evaluation / in-service, Partnership, Job application. El número es el total y la etiqueta roja las nuevas."],
      ["Specialty", "Filtra por una de las 7 especialidades."],
      ["Export CSV", "Descarga la lista con los filtros que tengas puestos."],
    ],
  }],
  [/^\/portal\/specialties/, {
    title: "Por especialidad",
    intro: "Una tarjeta por especialidad con el total de solicitudes, cuántas siguen abiertas y de qué área y tipo vienen.",
    items: [["Tocar", "La tarjeta abre todas las solicitudes de esa especialidad; las etiquetas abren la combinación (por ejemplo Urología + Hospitales)."]],
  }],
  [/^\/portal\/pipeline/, {
    title: "Pipeline",
    intro: "Tablero por etapas. Arrastra una tarjeta a otra columna para cambiar su estado (en celular usa el selector de la tarjeta).",
    items: [["Áreas", "Arriba puedes ver solo una área, por ejemplo solo fabricantes."], ["Columnas", "Cada columna es un estado. Lo ideal es que New esté casi vacía."]],
  }],
  [/^\/portal\/calendar/, {
    title: "Calendar",
    intro: "Fechas de casos, in-services, demos, seguimientos, entrevistas y eventos educativos (hora de El Paso).",
    items: [
      ["Case", "Sale solo cuando una solicitud tiene fecha de caso."],
      ["Next 2 weeks", "Lista de lo que viene. Marca Done o Cancel."],
      ["Add to calendar", "Para eventos que no son de una solicitud (eventos para residentes, visitas, juntas con fabricantes)."],
    ],
  }],
  [/^\/portal\/referrers/, {
    title: "Accounts",
    intro: "Directorio de hospitales, centros quirúrgicos, consultorios, fabricantes y GPO.",
    items: [["Números", "Cuántas solicitudes tiene cada cuenta y cuántas se ganaron."], ["Ligar una solicitud", "En la ficha, sección Account."]],
  }],
  [/^\/portal\/templates/, {
    title: "Templates",
    intro: "Mensajes listos para correo, WhatsApp o SMS en inglés y español.",
    items: [["Variables", "{{name}} se cambia por el nombre, {{reference}} por la referencia y {{date}} por la fecha del caso."], ["Orden", "El número define en qué orden aparecen."]],
  }],
  [/^\/portal\/analytics/, {
    title: "Analytics",
    intro: "Cómo le va al sitio web.",
    items: [
      ["Visits y Page views", "Cuántas personas entraron y cuántas páginas vieron."],
      ["Conversion", "Cuántos formularios se enviaron y el % de visitas que se volvieron solicitud."],
      ["Referring sites", "De qué sitios llegan (Google, LinkedIn…)."],
      ["Campaigns", "Si una publicación lleva ?utm_source=…, aquí se ve cuántos llegaron por ella."],
    ],
  }],
  [/^\/portal\/team/, {
    title: "Team",
    intro: "Quién puede entrar al portal (solo admins ven esta pantalla).",
    items: [["Agregar a alguien", "Agrégalo aquí y luego invítalo en Supabase → Authentication → Users con el mismo correo."], ["Admin", "Puede administrar el equipo y borrar solicitudes."]],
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
