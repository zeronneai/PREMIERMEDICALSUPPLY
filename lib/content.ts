/**
 * All public copy, in English and Spanish.
 * Source: Lucy Mendoza's answers to the website questionnaire (Dec 2026).
 * Product categories are a showcase by specialty, not a catalog. No pricing, no named clients.
 */
export type L = { en: string; es: string };
const t = (en: string, es: string): L => ({ en, es });

/* ------------------------------------------------------------------ */
/* Audiences: each one has its own entry point and form preset         */
/* ------------------------------------------------------------------ */
export type AudienceKey = "surgeon_practice" | "hospital_asc" | "manufacturer";
export type Audience = {
  key: AudienceKey;
  path: string;
  name: L;
  short: L;
  hero: L;
  intro: L;
  needs: { title: L; body: L }[];
  steps: L[];
  formTitle: L;
};

export const audiences: Audience[] = [
  {
    key: "surgeon_practice",
    path: "/surgeons-practices",
    name: t("Surgeons & Practices", "Cirujanos y consultorios"),
    short: t("When a surgeon says “I want to use this,” we take it from there.", "Cuando un cirujano dice “quiero usar esto”, nosotros nos encargamos."),
    hero: t("Your product, ready for your case.", "Su producto, listo para su caso."),
    intro: t(
      "Many of our conversations start in a physician's office. Tell us what you want to use and where you operate. We confirm availability, gather the documentation, work with the facility's review process and keep your office and OR team informed.",
      "Muchas de nuestras conversaciones empiezan en el consultorio. Díganos qué quiere usar y dónde opera. Confirmamos disponibilidad, reunimos la documentación, acompañamos el proceso de revisión del hospital y mantenemos informados a su consultorio y a su equipo de quirófano."
    ),
    needs: [
      { title: t("Ask about a product", "Preguntar por un producto"), body: t("Sizes, configurations, literature and whether it is already approved where you operate.", "Tamaños, configuraciones, literatura y si ya está aprobado donde opera.") },
      { title: t("Support for an upcoming case", "Apoyo para un caso próximo"), body: t("Share the case date. We confirm availability before the case and coordinate coverage.", "Comparta la fecha del caso. Confirmamos disponibilidad antes y coordinamos la cobertura.") },
      { title: t("Evaluations & in-services", "Evaluaciones e in-services"), body: t("Demos, staff in-services and no-charge evaluations when the manufacturer offers them.", "Demostraciones, in-services para su equipo y evaluaciones sin costo cuando el fabricante las ofrece.") },
      { title: t("Grow the practice", "Hacer crecer el consultorio"), body: t("Introductions to physicians with shared interests, community engagement and new service ideas.", "Presentaciones con médicos afines, presencia en la comunidad médica e ideas para nuevos servicios.") },
    ],
    steps: [
      t("You tell us the product and the facility.", "Usted nos dice el producto y el hospital."),
      t("We gather literature and documentation for the facility's review.", "Reunimos literatura y documentación para la revisión del hospital."),
      t("We confirm availability and sizes before the case.", "Confirmamos disponibilidad y tamaños antes del caso."),
      t("We follow up with purchasing afterward.", "Damos seguimiento con compras después."),
    ],
    formTitle: t("Tell us what you need", "Cuéntenos qué necesita"),
  },
  {
    key: "hospital_asc",
    path: "/hospitals-surgery-centers",
    name: t("Hospitals & Surgery Centers", "Hospitales y centros quirúrgicos"),
    short: t("A distributor that follows through with supply chain, value analysis and the OR.", "Un distribuidor que da seguimiento con compras, comités de evaluación y quirófano."),
    hero: t("Organized, on time, and easy to work with.", "Organizados, puntuales y fáciles de trabajar."),
    intro: t(
      "Supply chain, materials management and value analysis teams work with Premier because we arrive prepared. We bring the documentation a new product request needs, answer questions about cost, inventory and ordering, and stay involved if a request stalls.",
      "Los equipos de compras, materiales y comités de evaluación trabajan con Premier porque llegamos preparados. Traemos la documentación que requiere una solicitud de producto nuevo, resolvemos dudas de costo, inventario y pedidos, y seguimos presentes si una solicitud se detiene."
    ),
    needs: [
      { title: t("New product requests", "Solicitudes de producto nuevo"), body: t("Complete packets for value analysis or committee review, coordinated with the requesting surgeon.", "Expedientes completos para comité o evaluación de valor, coordinados con el cirujano solicitante.") },
      { title: t("Availability & case coverage", "Disponibilidad y cobertura de casos"), body: t("Confirmed availability before the case and a rep who keeps the OR team informed.", "Disponibilidad confirmada antes del caso y un representante que mantiene informado al quirófano.") },
      { title: t("Pricing through the manufacturer", "Precios a través del fabricante"), body: t("We negotiate directly with our manufacturing partners. Quotes follow your contract terms.", "Negociamos directamente con nuestros fabricantes. Las cotizaciones siguen sus términos de contrato.") },
      { title: t("Staff education", "Capacitación del personal"), body: t("In-services for nursing and OR staff, and resident education events.", "In-services para enfermería y quirófano, y eventos educativos para residentes.") },
    ],
    steps: [
      t("A surgeon requests or champions a product.", "Un cirujano solicita o impulsa un producto."),
      t("We assemble documentation for supply chain and value analysis.", "Armamos la documentación para compras y el comité."),
      t("We coordinate pricing with the manufacturer and confirm inventory.", "Coordinamos precio con el fabricante y confirmamos inventario."),
      t("We support the case and close the loop with purchasing.", "Apoyamos el caso y cerramos el ciclo con compras."),
    ],
    formTitle: t("Reach the right person at Premier", "Contacte a la persona indicada en Premier"),
  },
  {
    key: "manufacturer",
    path: "/manufacturing-partners",
    name: t("Manufacturing Partners", "Fabricantes aliados"),
    short: t("Direct relationships with the surgeons and facilities of our region.", "Relaciones directas con los cirujanos y hospitales de nuestra región."),
    hero: t("Put your portfolio in the right hands.", "Ponga su portafolio en las manos correctas."),
    intro: t(
      "Premier works as a regional and master distributor. Our team pairs medical backgrounds with business strategy, marketing and distribution experience, so new products reach the right surgeons, get through facility review and stay in use.",
      "Premier trabaja como distribuidor regional y master distributor. Nuestro equipo combina formación médica con estrategia de negocio, marketing y distribución, para que los productos nuevos lleguen a los cirujanos indicados, pasen la revisión del hospital y se sigan usando."
    ),
    needs: [
      { title: t("Market introduction", "Introducción al mercado"), body: t("Launch support with demos, in-services and early surgeon engagement.", "Apoyo de lanzamiento con demos, in-services y acercamiento temprano con cirujanos.") },
      { title: t("Facility access", "Acceso a hospitales"), body: t("Experience with supply chain, value analysis and committee review across hospitals and ASCs.", "Experiencia con compras, evaluación de valor y comités en hospitales y centros quirúrgicos.") },
      { title: t("Specialty coverage", "Cobertura por especialidad"), body: t("Seven surgical specialties, from OB/GYN and urology to spine and plastic surgery.", "Siete especialidades quirúrgicas, desde ginecología y urología hasta columna y cirugía plástica.") },
      { title: t("Reporting you can use", "Reportes útiles"), body: t("Clear communication on placements, evaluations and what the field is telling us.", "Comunicación clara sobre colocaciones, evaluaciones y lo que nos dice el mercado.") },
    ],
    steps: [
      t("Introduce your portfolio and target specialties.", "Presente su portafolio y especialidades objetivo."),
      t("We map surgeons and facilities that fit.", "Identificamos cirujanos y hospitales afines."),
      t("We arrange demos, in-services and evaluations.", "Organizamos demos, in-services y evaluaciones."),
      t("We support adoption and report back.", "Acompañamos la adopción y le reportamos."),
    ],
    formTitle: t("Start a partnership conversation", "Iniciar una conversación de alianza"),
  },
];
export const audienceByKey = (k: string) => audiences.find((a) => a.key === k);

/* ------------------------------------------------------------------ */
/* Portfolio categories and specialties                                */
/* ------------------------------------------------------------------ */
export type CategoryKey = "amniotic" | "soft_tissue" | "adm" | "spine" | "wound";
export const portfolio: Record<CategoryKey, { name: L; desc: L }> = {
  amniotic: { name: t("Amniotic tissue allografts", "Aloinjertos de tejido amniótico"), desc: t("Placental-derived allografts used across a range of surgical procedures.", "Aloinjertos de origen placentario utilizados en diversos procedimientos quirúrgicos.") },
  soft_tissue: { name: t("Soft-tissue protection", "Protección de tejidos blandos"), desc: t("Products designed to protect and support soft tissue during and after surgery.", "Productos diseñados para proteger y apoyar los tejidos blandos durante y después de la cirugía.") },
  adm: { name: t("Acellular dermal matrices", "Matrices dérmicas acelulares"), desc: t("Biologic matrices for reconstruction and soft-tissue reinforcement.", "Matrices biológicas para reconstrucción y refuerzo de tejidos blandos.") },
  spine: { name: t("Spine implants & instrumentation", "Implantes e instrumental de columna"), desc: t("Implant systems and instrumentation for spine procedures.", "Sistemas de implantes e instrumental para procedimientos de columna.") },
  wound: { name: t("Wound care grafts", "Injertos para manejo de heridas"), desc: t("Grafts for surgical and chronic wound management.", "Injertos para el manejo de heridas quirúrgicas y crónicas.") },
};

export type Specialty = {
  slug: string;
  name: L;
  short: L;
  intro: L;
  categories: CategoryKey[];
  focus: L[];
};

export const specialties: Specialty[] = [
  {
    slug: "obgyn-pelvic",
    name: t("OB/GYN + Pelvic Surgery", "Ginecología y obstetricia + cirugía pélvica"),
    short: t("Products for gynecologic, obstetric and pelvic floor procedures.", "Productos para procedimientos ginecológicos, obstétricos y de piso pélvico."),
    intro: t("We support OB/GYN surgeons and the facilities they operate in with a focused portfolio for gynecologic, obstetric and pelvic reconstruction procedures.", "Apoyamos a cirujanos gineco-obstetras y a sus hospitales con un portafolio enfocado en procedimientos ginecológicos, obstétricos y de reconstrucción pélvica."),
    categories: ["amniotic", "soft_tissue", "adm"],
    focus: [t("Cesarean and gynecologic procedures", "Cesáreas y procedimientos ginecológicos"), t("Pelvic floor reconstruction", "Reconstrucción de piso pélvico"), t("Minimally invasive gynecologic surgery", "Cirugía ginecológica de mínima invasión")],
  },
  {
    slug: "urology",
    name: t("Urology", "Urología"),
    short: t("Support for urologic surgery, from the office to the OR.", "Apoyo para cirugía urológica, del consultorio al quirófano."),
    intro: t("Urology practices and the facilities they work with count on Premier for product questions, availability before the case and follow-through with purchasing.", "Los urólogos y sus hospitales cuentan con Premier para dudas de producto, disponibilidad antes del caso y seguimiento con compras."),
    categories: ["amniotic", "soft_tissue", "adm"],
    focus: [t("Prostate and pelvic procedures", "Procedimientos de próstata y pélvicos"), t("Reconstructive urology", "Urología reconstructiva"), t("Office-based procedures", "Procedimientos en consultorio")],
  },
  {
    slug: "colorectal-bariatric",
    name: t("Colorectal + Bariatric", "Colorrectal + bariátrica"),
    short: t("Products for colorectal, bariatric and abdominal wall procedures.", "Productos para procedimientos colorrectales, bariátricos y de pared abdominal."),
    intro: t("For colorectal and bariatric programs, we bring soft-tissue and reconstruction options and coordinate the facility review a new product needs.", "Para programas colorrectales y bariátricos, ofrecemos opciones de tejidos blandos y reconstrucción, y coordinamos la revisión que requiere un producto nuevo."),
    categories: ["soft_tissue", "adm", "wound"],
    focus: [t("Abdominal wall reconstruction", "Reconstrucción de pared abdominal"), t("Colorectal procedures", "Procedimientos colorrectales"), t("Bariatric programs", "Programas bariátricos")],
  },
  {
    slug: "hand-upper-extremity",
    name: t("Hand + Upper Extremity", "Mano + extremidad superior"),
    short: t("Options for tendon, nerve and soft-tissue procedures of the hand and arm.", "Opciones para procedimientos de tendón, nervio y tejido blando de mano y brazo."),
    intro: t("Hand and upper extremity surgeons work with Premier for soft-tissue products, case coverage and in-services for their OR teams.", "Los cirujanos de mano y extremidad superior trabajan con Premier para productos de tejido blando, cobertura de casos e in-services para su equipo."),
    categories: ["amniotic", "soft_tissue", "wound"],
    focus: [t("Tendon and nerve procedures", "Procedimientos de tendón y nervio"), t("Soft-tissue repair", "Reparación de tejidos blandos"), t("Trauma and reconstruction", "Trauma y reconstrucción")],
  },
  {
    slug: "foot-lower-extremity",
    name: t("Foot + Lower Extremity", "Pie + extremidad inferior"),
    short: t("Grafts and soft-tissue options for foot, ankle and lower extremity care.", "Injertos y opciones de tejido blando para pie, tobillo y extremidad inferior."),
    intro: t("Podiatric and orthopedic surgeons rely on Premier for wound care grafts, soft-tissue options and clear answers about ordering and availability.", "Podólogos y ortopedistas confían en Premier para injertos de heridas, opciones de tejido blando y respuestas claras sobre pedidos y disponibilidad."),
    categories: ["wound", "amniotic", "adm"],
    focus: [t("Foot and ankle reconstruction", "Reconstrucción de pie y tobillo"), t("Surgical wound management", "Manejo de heridas quirúrgicas"), t("Limb salvage programs", "Programas de salvamento de extremidades")],
  },
  {
    slug: "spine-neural",
    name: t("Spine + Neural", "Columna + neural"),
    short: t("Spine implants, instrumentation and soft-tissue protection.", "Implantes de columna, instrumental y protección de tejidos blandos."),
    intro: t("Our spine portfolio combines implants and instrumentation with soft-tissue protection, supported by case coverage and direct access to manufacturers.", "Nuestro portafolio de columna combina implantes e instrumental con protección de tejidos blandos, respaldado por cobertura de casos y acceso directo a fabricantes."),
    categories: ["spine", "soft_tissue", "amniotic"],
    focus: [t("Spinal fusion and instrumentation", "Fusión e instrumentación de columna"), t("Neural and dural protection", "Protección neural y dural"), t("Revision procedures", "Procedimientos de revisión")],
  },
  {
    slug: "plastic-reconstructive",
    name: t("Plastic + Reconstructive", "Plástica + reconstructiva"),
    short: t("Dermal matrices and grafts for reconstructive procedures.", "Matrices dérmicas e injertos para procedimientos reconstructivos."),
    intro: t("Plastic and reconstructive surgeons work with Premier for acellular dermal matrices, grafts and the coordination a new product request needs.", "Los cirujanos plásticos y reconstructivos trabajan con Premier para matrices dérmicas acelulares, injertos y la coordinación que requiere un producto nuevo."),
    categories: ["adm", "wound", "soft_tissue"],
    focus: [t("Breast reconstruction", "Reconstrucción mamaria"), t("Complex wound reconstruction", "Reconstrucción de heridas complejas"), t("Aesthetic and revision procedures", "Procedimientos estéticos y de revisión")],
  },
];
export const specialtyBySlug = (s: string) => specialties.find((x) => x.slug === s);

/* ------------------------------------------------------------------ */
/* Products | Partnerships | Performance                               */
/* ------------------------------------------------------------------ */
export const pillars = [
  { key: "products", name: t("Products", "Productos"), body: t("A selective portfolio by specialty, with direct access to the manufacturers behind it: pricing negotiated at the source, demos, in-services, evaluations and an early look at what's new.", "Un portafolio selecto por especialidad, con acceso directo a los fabricantes: precios negociados en origen, demos, in-services, evaluaciones y acceso temprano a lo nuevo.") },
  { key: "partnerships", name: t("Partnerships", "Alianzas"), body: t("We learn what each team wants to build. That can mean a marketing initiative, introductions to physicians with shared interests, or a new service line.", "Conocemos lo que cada equipo quiere construir. Puede ser una iniciativa de marketing, presentaciones con médicos afines o una nueva línea de servicio.") },
  { key: "performance", name: t("Performance", "Resultados"), body: t("Availability confirmed before the case, the OR team kept informed, purchasing followed up afterward. If a request stalls, we stay with it.", "Disponibilidad confirmada antes del caso, el quirófano informado, seguimiento con compras después. Si una solicitud se detiene, seguimos con ella.") },
] as const;

/** What happens after a surgeon says "I want to use this." */
export const process = [
  { title: t("“I want to use this.”", "“Quiero usar esto.”"), body: t("A surgeon requests a product for a case or champions it for broader use.", "Un cirujano pide un producto para un caso o lo impulsa para uso más amplio.") },
  { title: t("Documentation", "Documentación"), body: t("We gather literature and everything the facility's review needs.", "Reunimos la literatura y todo lo que necesita la revisión del hospital.") },
  { title: t("Facility review", "Revisión del hospital"), body: t("We work with supply chain, value analysis or the practice's buyer.", "Trabajamos con compras, el comité de evaluación o el comprador del consultorio.") },
  { title: t("Cost, inventory, ordering", "Costo, inventario, pedido"), body: t("Pricing goes through the manufacturer and your contract terms.", "El precio pasa por el fabricante y sus términos de contrato.") },
  { title: t("Case day", "Día del caso"), body: t("Availability confirmed, the office and OR team informed.", "Disponibilidad confirmada, consultorio y quirófano informados.") },
  { title: t("Follow-through", "Seguimiento"), body: t("We follow up with purchasing and stay involved if anything stalls.", "Damos seguimiento con compras y seguimos presentes si algo se detiene.") },
];

/** Anonymized examples (no physician or facility names at launch). */
export const examples = [
  { kicker: t("Product introduction", "Introducción de producto"), title: t("From a surgeon's request to an approved product", "De la petición de un cirujano a un producto aprobado"), need: t("A surgeon wanted to use a new soft-tissue product at a hospital where it wasn't on contract.", "Un cirujano quería usar un producto de tejido blando nuevo en un hospital donde no estaba en contrato."), did: t("Premier assembled the literature and documentation, coordinated the new product request with value analysis and confirmed availability for the first case.", "Premier reunió la literatura y documentación, coordinó la solicitud con el comité de evaluación y confirmó disponibilidad para el primer caso.") },
  { kicker: t("Staff in-service", "In-service para el personal"), title: t("An OR team ready on day one", "Un quirófano listo desde el primer día"), need: t("A surgery center adding a new procedure needed its nursing and OR staff comfortable with the products.", "Un centro quirúrgico que agregaba un procedimiento necesitaba que enfermería y quirófano conocieran los productos."), did: t("Premier arranged a manufacturer-led in-service, shared reference materials and covered the first cases.", "Premier organizó un in-service con el fabricante, compartió materiales de referencia y cubrió los primeros casos.") },
  { kicker: t("Resident education", "Educación para residentes"), title: t("Hands-on learning for the next generation", "Aprendizaje práctico para la siguiente generación"), need: t("A residency program wanted practical exposure to current surgical products.", "Un programa de residencia buscaba exposición práctica a productos quirúrgicos actuales."), did: t("Premier coordinated an education event with manufacturing partners, products and specialists.", "Premier coordinó un evento educativo con fabricantes aliados, productos y especialistas.") },
];

/* ------------------------------------------------------------------ */
/* FAQ: the questions buyers ask most often                            */
/* ------------------------------------------------------------------ */
export const faqs: { q: L; a: L }[] = [
  { q: t("Is this product available, and is it already approved at my facility?", "¿Este producto está disponible y ya está aprobado en mi hospital?"), a: t("Tell us the product and where you operate. We check availability and whether it is already on contract or approved there. If it isn't, we can help with a new product request.", "Díganos el producto y dónde opera. Revisamos disponibilidad y si ya está en contrato o aprobado ahí. Si no lo está, le ayudamos con una solicitud de producto nuevo.") },
  { q: t("What sizes and configurations are available?", "¿Qué tamaños y configuraciones hay?"), a: t("It depends on the product and manufacturer. Send an inquiry with the product or category and we'll share sizes, configurations and literature.", "Depende del producto y del fabricante. Envíe una consulta con el producto o la categoría y le compartimos tamaños, configuraciones y literatura.") },
  { q: t("How do we order, and can you confirm availability for an upcoming case?", "¿Cómo hacemos el pedido y pueden confirmar disponibilidad para un caso próximo?"), a: t("Existing customers can contact their Premier rep directly. For a new request, use the form and include the case date. We confirm availability before the case and keep the office and OR team informed.", "Los clientes actuales pueden contactar directamente a su representante. Para una solicitud nueva, use el formulario e incluya la fecha del caso. Confirmamos disponibilidad antes y mantenemos informados al consultorio y al quirófano.") },
  { q: t("Can Premier help with a new product request or evaluation?", "¿Premier puede ayudar con una solicitud de producto nuevo o una evaluación?"), a: t("Yes. We gather documentation, coordinate with the facility through value analysis or committee review, and explore no-charge evaluations when the manufacturer offers them.", "Sí. Reunimos la documentación, coordinamos con el hospital durante el comité o la evaluación de valor, y exploramos evaluaciones sin costo cuando el fabricante las ofrece.") },
  { q: t("Can you provide product literature, arrange an in-service, or coordinate case coverage?", "¿Pueden enviar literatura, organizar un in-service o coordinar cobertura de casos?"), a: t("Yes, all three. Tell us what you need in the form and the right person on our team will follow up.", "Sí, las tres cosas. Indíquelo en el formulario y la persona indicada de nuestro equipo le dará seguimiento.") },
  { q: t("Why don't you list prices?", "¿Por qué no publican precios?"), a: t("Pricing is set by the manufacturer and negotiated with each facility. The product, purchasing arrangement and contract terms determine the quote.", "El precio lo fija el fabricante y se negocia con cada hospital. El producto, el acuerdo de compra y los términos de contrato determinan la cotización.") },
  { q: t("Where do you work?", "¿Dónde trabajan?"), a: t("Premier MedSource is based in El Paso and San Antonio, Texas, and works with hospitals, surgery centers and practices across the region.", "Premier MedSource tiene base en El Paso y San Antonio, Texas, y trabaja con hospitales, centros quirúrgicos y consultorios de la región.") },
  { q: t("I'm a manufacturer. How do we start working together?", "Soy fabricante. ¿Cómo empezamos a trabajar juntos?"), a: t("Use the partnership form with your portfolio and target specialties. We'll set up a conversation.", "Use el formulario de alianzas con su portafolio y especialidades de interés. Agendaremos una conversación.") },
];

/* ------------------------------------------------------------------ */
/* About: Savanna                                                       */
/* ------------------------------------------------------------------ */
export const about = {
  eyebrow: t("Founder & CEO", "Fundadora y CEO"),
  title: t("Savanna Gutierrez", "Savanna Gutierrez"),
  headline: t("CEO, Premier MedSource · Entrepreneur in Biologics & Spine Technologies", "CEO de Premier MedSource · Emprendedora en biológicos y tecnologías de columna"),
  facts: [
    { k: t("Focus", "Enfoque"), v: t("Biologics & spine technologies", "Biológicos y tecnologías de columna") },
    { k: t("Education", "Formación"), v: t("University of North Carolina", "University of North Carolina") },
    { k: t("Based in", "Con base en"), v: t("El Paso, Texas", "El Paso, Texas") },
    { k: t("Website", "Sitio web"), v: t("alliance-spine.com", "alliance-spine.com"), url: "https://alliance-spine.com", label: "alliance-spine.com" },
  ] as { k: L; v: L; url?: string; label?: string }[],
  lead: t(
    "An entrepreneur in biologics and spine technologies, Savanna built Premier MedSource on a simple idea: surgeons and facilities deserve a distributor who knows the hardware, knows the manufacturers and stays with the work until it's done.",
    "Emprendedora en biológicos y tecnologías de columna, Savanna fundó Premier MedSource con una idea simple: cirujanos y hospitales merecen un distribuidor que conozca el producto, conozca a los fabricantes y se quede con el trabajo hasta terminarlo."
  ),
  story: [
    t("Her career began in manufacturing, where she learned how surgical products are designed, made and brought to market. That background gave her a working knowledge of surgical hardware that most distributors never get.", "Su carrera empezó en manufactura, donde aprendió cómo se diseñan, fabrican y lanzan los productos quirúrgicos. Esa experiencia le dio un conocimiento práctico del instrumental quirúrgico que pocos distribuidores tienen."),
    t("As a master distributor, she built relationships on both sides of the table: with the manufacturers who make the products and with the surgeons, supply chain teams and administrators who use and buy them.", "Como master distributor, construyó relaciones en ambos lados de la mesa: con los fabricantes que hacen los productos y con los cirujanos, equipos de compras y administradores que los usan y compran."),
    t("Premier brings those relationships together with a team that has medical backgrounds and experience in business strategy, marketing and distribution, with the structure of an established regional distributor and the attention of a boutique firm.", "Premier une esas relaciones con un equipo de formación médica y experiencia en estrategia, marketing y distribución, con la estructura de un distribuidor regional establecido y la atención de una firma boutique."),
  ],
  quote: t("When a surgeon says “I want to use this,” that's where our work starts, not where it ends.", "Cuando un cirujano dice “quiero usar esto”, ahí empieza nuestro trabajo, no ahí termina."),
  pending: t("Copy draft based on the client brief. Final bio and portraits from the founder session are pending approval.", "Texto preliminar basado en el brief. La biografía final y los retratos de la sesión con la fundadora están pendientes de aprobación."),
};

/* ------------------------------------------------------------------ */
/* Careers                                                              */
/* ------------------------------------------------------------------ */
export const careers = {
  title: t("Join our team", "Únase a nuestro equipo"),
  lead: t("We're looking for reps who want to grow with Premier: people who earn trust in the OR, follow through with purchasing and care about the surgeons and facilities they serve.", "Buscamos representantes que quieran crecer con Premier: personas que se ganan la confianza en el quirófano, dan seguimiento con compras y se preocupan por los cirujanos y hospitales que atienden."),
  why: [
    { title: t("Direct manufacturer access", "Acceso directo a fabricantes"), body: t("Represent products you can learn deeply, with partners who support you in the field.", "Represente productos que puede conocer a fondo, con fabricantes que lo respaldan en campo.") },
    { title: t("A team with range", "Un equipo completo"), body: t("Work alongside people with medical, strategy, marketing and distribution backgrounds.", "Trabaje con personas de formación médica, estrategia, marketing y distribución.") },
    { title: t("Room to build", "Espacio para crecer"), body: t("A growing regional distributor across El Paso and San Antonio, with new specialties and territories ahead.", "Un distribuidor regional en crecimiento en El Paso y San Antonio, con nuevas especialidades y territorios por delante.") },
  ],
  roles: [t("Surgical sales representative", "Representante de ventas quirúrgicas"), t("Associate sales representative", "Representante asociado"), t("Clinical / case coverage specialist", "Especialista clínico / cobertura de casos")],
};

/* ------------------------------------------------------------------ */
/* UI strings                                                           */
/* ------------------------------------------------------------------ */
export const ui = {
  nav: {
    specialties: t("Specialties", "Especialidades"),
    surgeons: t("Surgeons & Practices", "Cirujanos y consultorios"),
    facilities: t("Hospitals & ASCs", "Hospitales y centros"),
    partners: t("Manufacturers", "Fabricantes"),
    about: t("About", "Nosotros"),
    faq: t("FAQ", "Preguntas"),
    careers: t("Join Our Team", "Únase al equipo"),
    contact: t("Connect With Us", "Contáctenos"),
    discover: t("Discover Premier", "Descubra Premier"),
    whoFor: t("Who we serve", "A quién servimos"),
  },
  cta: {
    linkedin: t("Follow Savanna on LinkedIn", "Siga a Savanna en LinkedIn"),
    inquire: t("Send an inquiry", "Enviar consulta"),
    explore: t("Explore specialties", "Ver especialidades"),
    start: t("Start here", "Empiece aquí"),
  },
  footer: {
    blurb: t("A regional surgical distributor for hospitals, surgery centers and physician practices. Products, partnerships and performance.", "Distribuidor quirúrgico regional para hospitales, centros quirúrgicos y consultorios. Productos, alianzas y resultados."),
    rights: t("All rights reserved.", "Todos los derechos reservados."),
    privacy: t("Privacy", "Privacidad"),
    pending: t("Public phone, e-mail and address coming soon.", "Teléfono, correo y dirección públicos muy pronto."),
    noPhi: t("Please don't send patient information through this website.", "Por favor no envíe información de pacientes a través de este sitio."),
  },
};
