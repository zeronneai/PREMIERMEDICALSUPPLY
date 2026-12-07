import type { Lang } from "./site";

export type L = { en: string; es: string };
export const t = (v: L, lang: Lang) => v[lang];

/* ------------------------------------------------------------------ */
/* Product categories                                                  */
/* PLACEHOLDER: the catalogue is a starting point built from what the  */
/* business advertises (incontinence + home medical equipment).        */
/* Confirm exact products/brands with the client.                      */
/* ------------------------------------------------------------------ */

export type Category = {
  slug: string;
  icon: "drop" | "wheelchair" | "shower" | "bed" | "hand";
  name: L;
  short: L;
  intro: L;
  items: { name: L; note: L }[];
  forWho: L;
  faqs: { q: L; a: L }[];
  keywords: L;
};

export const categories: Category[] = [
  {
    slug: "incontinence-supplies",
    icon: "drop",
    keywords: {
      en: "incontinence supplies El Paso, adult briefs, protective underwear, Presto incontinence products, underpads",
      es: "productos para incontinencia El Paso, pañales para adulto, ropa interior protectora, Presto, protectores de cama",
    },
    name: { en: "Incontinence Supplies", es: "Productos para Incontinencia" },
    short: {
      en: "Premium briefs, protective underwear, pads and underpads — delivered discreetly.",
      es: "Pañales premium, ropa interior protectora, toallas y protectores de cama, entregados con discreción.",
    },
    intro: {
      en: "Incontinence care is our specialty. We carry premium absorbent products, including the Presto® line, and help you find the right style, size and absorbency so your loved one stays dry, comfortable and confident. Orders can be set up as a recurring monthly delivery so you never run out.",
      es: "La incontinencia es nuestra especialidad. Manejamos productos absorbentes premium, incluida la línea Presto®, y le ayudamos a elegir el estilo, la talla y la absorción correctos para que su ser querido se mantenga seco, cómodo y con confianza. Puede programar una entrega mensual para no quedarse sin producto.",
    },
    items: [
      { name: { en: "Adult briefs (tab-style)", es: "Pañales para adulto (con cintas)" }, note: { en: "For moderate to heavy needs and caregiver-assisted changes.", es: "Para necesidades moderadas a altas y cambios con ayuda del cuidador." } },
      { name: { en: "Protective underwear (pull-ups)", es: "Ropa interior protectora (tipo calzón)" }, note: { en: "Feels like regular underwear for active users.", es: "Se siente como ropa interior normal para personas activas." } },
      { name: { en: "Bladder pads & liners", es: "Toallas y protectores para vejiga" }, note: { en: "Light protection worn inside your own underwear.", es: "Protección ligera que se usa dentro de su ropa interior." } },
      { name: { en: "Underpads (chux)", es: "Protectores de cama (chux)" }, note: { en: "Disposable or washable pads for beds and chairs.", es: "Desechables o lavables para camas y sillas." } },
      { name: { en: "Wipes & skin care", es: "Toallitas y cuidado de la piel" }, note: { en: "Cleansing wipes, washcloths and barrier creams.", es: "Toallitas limpiadoras, paños y cremas protectoras." } },
      { name: { en: "Booster pads", es: "Refuerzos absorbentes" }, note: { en: "Add capacity to briefs for overnight use.", es: "Aumentan la capacidad del pañal para la noche." } },
    ],
    forWho: {
      en: "Seniors, people living with disabilities, post-surgery recovery, and the family caregivers who support them.",
      es: "Adultos mayores, personas con discapacidad, recuperación después de cirugía y los familiares que los cuidan.",
    },
    faqs: [
      {
        q: { en: "How do I know which size to order?", es: "¿Cómo sé qué talla pedir?" },
        a: { en: "Measure around the widest part of the hips and the waist and use the larger number. Call or message us with the measurement and we'll match it to the right size — we can also send samples when available.", es: "Mida la parte más ancha de la cadera y la cintura y use la medida mayor. Llámenos o escríbanos con la medida y le indicamos la talla correcta; también podemos enviar muestras cuando haya disponibles." },
      },
      {
        q: { en: "Can I set up a monthly delivery?", es: "¿Puedo programar una entrega mensual?" },
        a: { en: "Yes. Tell us the products and quantities you use each month and we'll schedule recurring deliveries and remind you before each one.", es: "Sí. Díganos qué productos y cantidades usa al mes y programamos entregas recurrentes con un recordatorio antes de cada una." },
      },
    ],
  },
  {
    slug: "mobility-aids",
    icon: "wheelchair",
    keywords: {
      en: "wheelchairs El Paso, walkers, rollators, transport chair, canes, mobility equipment El Paso TX",
      es: "sillas de ruedas El Paso, andaderas, caminadoras con asiento, bastones, equipo de movilidad",
    },
    name: { en: "Wheelchairs & Mobility", es: "Sillas de Ruedas y Movilidad" },
    short: {
      en: "Wheelchairs, transport chairs, rollators, walkers and canes, fitted to the user.",
      es: "Sillas de ruedas, sillas de transporte, andaderas con asiento y bastones, ajustados a cada persona.",
    },
    intro: {
      en: "The right mobility aid helps people move around home and town more safely and independently. We'll help you compare options by weight capacity, seat width, folding size for the car, and how the equipment will be used day-to-day.",
      es: "El equipo de movilidad correcto ayuda a moverse en casa y en la ciudad con más seguridad e independencia. Le ayudamos a comparar opciones por capacidad de peso, ancho del asiento, tamaño plegado para el carro y cómo se usará cada día.",
    },
    items: [
      { name: { en: "Standard & lightweight wheelchairs", es: "Sillas de ruedas estándar y ligeras" }, note: { en: "Multiple seat widths and leg-rest options.", es: "Varios anchos de asiento y opciones de reposapiés." } },
      { name: { en: "Transport chairs", es: "Sillas de transporte" }, note: { en: "Compact chairs pushed by a caregiver — easy to load in a car.", es: "Compactas, las empuja el cuidador; fáciles de subir al carro." } },
      { name: { en: "Rollators (walkers with seat)", es: "Andaderas con asiento (rollators)" }, note: { en: "Hand brakes, a seat to rest and a storage basket.", es: "Con frenos de mano, asiento para descansar y canasta." } },
      { name: { en: "Standard & wheeled walkers", es: "Andaderas estándar y con ruedas" }, note: { en: "Folding, adjustable-height frames.", es: "Plegables y de altura ajustable." } },
      { name: { en: "Canes & crutches", es: "Bastones y muletas" }, note: { en: "Single-point, quad canes and adjustable crutches.", es: "Bastón sencillo, de cuatro puntas y muletas ajustables." } },
    ],
    forWho: {
      en: "Anyone recovering from surgery or an injury, older adults, and people with long-term mobility needs.",
      es: "Personas en recuperación de cirugía o lesión, adultos mayores y quienes tienen necesidades de movilidad a largo plazo.",
    },
    faqs: [
      {
        q: { en: "What's the difference between a wheelchair and a transport chair?", es: "¿Cuál es la diferencia entre silla de ruedas y silla de transporte?" },
        a: { en: "A wheelchair has large rear wheels so the user can propel themselves. A transport chair has small wheels, is lighter, and is pushed by a companion.", es: "La silla de ruedas tiene ruedas traseras grandes para que la persona se impulse sola. La silla de transporte tiene ruedas pequeñas, es más ligera y la empuja un acompañante." },
      },
      {
        q: { en: "Do you deliver and set up the equipment?", es: "¿Entregan y arman el equipo?" },
        a: { en: "Yes, we deliver locally and show you how to adjust and use the equipment safely.", es: "Sí, entregamos localmente y le mostramos cómo ajustar y usar el equipo de forma segura." },
      },
    ],
  },
  {
    slug: "bathroom-safety",
    icon: "shower",
    keywords: {
      en: "shower chair El Paso, bedside commode, raised toilet seat, grab bars, transfer bench",
      es: "silla para regadera El Paso, cómodo, asiento elevado para inodoro, barras de apoyo, banco de transferencia",
    },
    name: { en: "Bathroom Safety", es: "Seguridad en el Baño" },
    short: {
      en: "Shower chairs, transfer benches, commodes, raised toilet seats and grab bars.",
      es: "Sillas para regadera, bancos de transferencia, cómodos, asientos elevados y barras de apoyo.",
    },
    intro: {
      en: "The bathroom is where many falls at home happen. A few simple pieces of equipment can make bathing and toileting easier for the user and the caregiver. We'll help you choose what fits your bathroom layout.",
      es: "El baño es donde ocurren muchas caídas en casa. Unos cuantos equipos sencillos pueden hacer que bañarse y usar el inodoro sea más fácil para la persona y su cuidador. Le ayudamos a elegir lo que se adapta a su baño.",
    },
    items: [
      { name: { en: "Shower chairs & stools", es: "Sillas y bancos para regadera" }, note: { en: "With or without back, adjustable height.", es: "Con o sin respaldo, altura ajustable." } },
      { name: { en: "Tub transfer benches", es: "Bancos de transferencia para tina" }, note: { en: "Slide over the tub wall while seated.", es: "Permiten pasar sobre la tina estando sentado." } },
      { name: { en: "Bedside commodes (3-in-1)", es: "Cómodos junto a la cama (3 en 1)" }, note: { en: "Use bedside, over the toilet or as a raised seat.", es: "Se usan junto a la cama, sobre el inodoro o como asiento elevado." } },
      { name: { en: "Raised toilet seats", es: "Asientos elevados para inodoro" }, note: { en: "With or without arms.", es: "Con o sin descansabrazos." } },
      { name: { en: "Grab bars & hand-held showers", es: "Barras de apoyo y regaderas de mano" }, note: { en: "Ask us about installation options.", es: "Pregúntenos por opciones de instalación." } },
    ],
    forWho: {
      en: "Older adults, people recovering from hip or knee surgery, and families preparing a home for a loved one.",
      es: "Adultos mayores, personas en recuperación de cirugía de cadera o rodilla y familias que preparan su casa para un ser querido.",
    },
    faqs: [
      {
        q: { en: "Which shower chair fits my tub?", es: "¿Qué silla para regadera cabe en mi tina?" },
        a: { en: "Measure the inside width of the tub or shower and the height of the tub wall, then send us the numbers. We'll recommend a chair or transfer bench that fits.", es: "Mida el ancho interior de la tina o regadera y la altura de la pared de la tina y envíenos las medidas. Le recomendamos una silla o banco que quepa." },
      },
    ],
  },
  {
    slug: "hospital-beds",
    icon: "bed",
    keywords: {
      en: "hospital bed for home El Paso, semi-electric hospital bed, patient lift, pressure mattress, overbed table",
      es: "cama de hospital para casa El Paso, cama semi eléctrica, grúa para paciente, colchón de presión, mesa para cama",
    },
    name: { en: "Hospital Beds & Bedroom", es: "Camas de Hospital y Recámara" },
    short: {
      en: "Home hospital beds, mattresses, rails, overbed tables and patient lifts.",
      es: "Camas de hospital para casa, colchones, barandales, mesas para cama y grúas para paciente.",
    },
    intro: {
      en: "Caring for someone at home is easier with the right bed setup. We offer semi-electric and full-electric home hospital beds plus the accessories that go with them, and we deliver and assemble them in the room you choose.",
      es: "Cuidar a alguien en casa es más fácil con la cama adecuada. Ofrecemos camas de hospital semi eléctricas y eléctricas para el hogar, con sus accesorios, y las entregamos y armamos en el cuarto que usted elija.",
    },
    items: [
      { name: { en: "Semi-electric & full-electric beds", es: "Camas semi eléctricas y eléctricas" }, note: { en: "Adjustable head, feet and height.", es: "Cabecera, pies y altura ajustables." } },
      { name: { en: "Mattresses & overlays", es: "Colchones y sobrecolchones" }, note: { en: "Foam and alternating-pressure options.", es: "Opciones de espuma y de presión alterna." } },
      { name: { en: "Bed rails & assist handles", es: "Barandales y asas de apoyo" }, note: { en: "Half and full-length options.", es: "Opciones de medio y largo completo." } },
      { name: { en: "Overbed tables", es: "Mesas para cama" }, note: { en: "Height-adjustable tables for meals and reading.", es: "Mesas de altura ajustable para comer y leer." } },
      { name: { en: "Patient lifts & slings", es: "Grúas para paciente y arneses" }, note: { en: "Help caregivers with safe transfers.", es: "Ayudan al cuidador con traslados seguros." } },
    ],
    forWho: {
      en: "Families caring for a loved one at home, hospice and home-health patients, and people coming home from the hospital.",
      es: "Familias que cuidan a un ser querido en casa, pacientes de hospicio y salud en el hogar, y personas que salen del hospital.",
    },
    faqs: [
      {
        q: { en: "How fast can you deliver a hospital bed?", es: "¿Qué tan rápido entregan una cama de hospital?" },
        a: { en: "In many cases we can deliver within a few business days, depending on stock and paperwork. Send a request and we'll confirm a delivery window.", es: "En muchos casos podemos entregar en pocos días hábiles, según inventario y papeleo. Envíe su solicitud y le confirmamos el horario de entrega." },
      },
    ],
  },
  {
    slug: "daily-living",
    icon: "hand",
    keywords: {
      en: "daily living aids El Paso, reachers, dressing aids, home medical supplies El Paso",
      es: "ayudas para la vida diaria El Paso, pinzas alcanzadoras, ayudas para vestirse, suministros médicos",
    },
    name: { en: "Daily Living Aids", es: "Ayudas para la Vida Diaria" },
    short: {
      en: "Reachers, dressing aids, cushions and everyday supplies for independence at home.",
      es: "Pinzas alcanzadoras, ayudas para vestirse, cojines y suministros para la independencia en casa.",
    },
    intro: {
      en: "Small tools can make a big difference in everyday independence. Ask us about aids for reaching, dressing, sitting comfortably and staying organized at home.",
      es: "Las herramientas pequeñas pueden hacer una gran diferencia en la independencia diaria. Pregúntenos por ayudas para alcanzar, vestirse, sentarse cómodamente y organizarse en casa.",
    },
    items: [
      { name: { en: "Reachers & grabbers", es: "Pinzas alcanzadoras" }, note: { en: "Pick things up without bending.", es: "Recoja objetos sin agacharse." } },
      { name: { en: "Dressing aids", es: "Ayudas para vestirse" }, note: { en: "Sock aids, long shoehorns, button hooks.", es: "Ponedor de calcetines, calzador largo, abotonador." } },
      { name: { en: "Seat & wheelchair cushions", es: "Cojines para asiento y silla de ruedas" }, note: { en: "Foam and gel options.", es: "Opciones de espuma y gel." } },
      { name: { en: "Gloves & disposable supplies", es: "Guantes y desechables" }, note: { en: "Exam gloves and caregiver supplies.", es: "Guantes de examen y suministros para el cuidador." } },
    ],
    forWho: {
      en: "Anyone who wants to keep doing everyday tasks independently, and the caregivers who help them.",
      es: "Cualquier persona que quiera seguir haciendo sus tareas diarias de forma independiente, y quienes le ayudan.",
    },
    faqs: [],
  },
];

/* ------------------------------------------------------------------ */
/* Service areas — local landing pages for SEO                         */
/* PLACEHOLDER: confirm the delivery radius with the client.           */
/* ------------------------------------------------------------------ */

export type Area = { slug: string; name: string; state: string; zips: string[]; blurb: L };

export const areas: Area[] = [
  {
    slug: "el-paso",
    name: "El Paso",
    state: "TX",
    zips: ["79901", "79902", "79903", "79904", "79905", "79907", "79912", "79915", "79924", "79925", "79930", "79932", "79934", "79935", "79936", "79938"],
    blurb: {
      en: "Our office is on Goodyear Dr in East El Paso, so we can reach the Eastside, Northeast, Westside, Central, the Lower Valley and Mission Valley quickly. Families across the city call us for incontinence products delivered to the door and for home medical equipment set up the same week.",
      es: "Nuestra oficina está en Goodyear Dr, en el Este de El Paso, así que llegamos rápido al Eastside, Noreste, Westside, Centro, Lower Valley y Mission Valley. Familias de toda la ciudad nos llaman para recibir productos para incontinencia en su puerta y equipo médico instalado en la misma semana.",
    },
  },
  {
    slug: "horizon-city",
    name: "Horizon City",
    state: "TX",
    zips: ["79928"],
    blurb: {
      en: "Horizon City is just minutes from our East El Paso office. We deliver incontinence supplies on a monthly schedule and bring mobility and bathroom-safety equipment right to your home.",
      es: "Horizon City está a minutos de nuestra oficina en el Este de El Paso. Entregamos productos para incontinencia cada mes y llevamos equipo de movilidad y seguridad para el baño directamente a su casa.",
    },
  },
  {
    slug: "socorro",
    name: "Socorro",
    state: "TX",
    zips: ["79927"],
    blurb: {
      en: "Socorro families can order by phone, text or online and get supplies delivered without a trip into the city. We speak Spanish and English.",
      es: "Las familias de Socorro pueden pedir por teléfono, mensaje o en línea y recibir sus productos sin tener que ir a la ciudad. Hablamos español e inglés.",
    },
  },
  {
    slug: "san-elizario",
    name: "San Elizario",
    state: "TX",
    zips: ["79849"],
    blurb: {
      en: "We serve San Elizario and the Mission Valley with home delivery of incontinence products, wheelchairs, walkers and home hospital beds.",
      es: "Atendemos San Elizario y el Mission Valley con entrega a domicilio de productos para incontinencia, sillas de ruedas, andaderas y camas de hospital.",
    },
  },
  {
    slug: "canutillo",
    name: "Canutillo",
    state: "TX",
    zips: ["79835"],
    blurb: {
      en: "From the Westside to Canutillo, we bring home medical equipment and supplies to your door and help you set everything up.",
      es: "Del Westside a Canutillo, llevamos equipo médico y suministros hasta su puerta y le ayudamos a instalar todo.",
    },
  },
  {
    slug: "sunland-park",
    name: "Sunland Park",
    state: "NM",
    zips: ["88063"],
    blurb: {
      en: "Sunland Park and Santa Teresa are part of our neighborhood. Ask us about delivery to your address in New Mexico.",
      es: "Sunland Park y Santa Teresa son parte de nuestra comunidad. Pregúntenos por la entrega a su domicilio en Nuevo México.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const faqs: { q: L; a: L; group: "ordering" | "insurance" | "delivery" | "products" }[] = [
  {
    group: "ordering",
    q: { en: "How do I place an order?", es: "¿Cómo hago un pedido?" },
    a: { en: "Call us at (915) 594-3333, send a text, or fill out the request form on this site. A team member will confirm the products, quantities and delivery details with you.", es: "Llámenos al (915) 594-3333, envíenos un mensaje o llene el formulario de solicitud en este sitio. Alguien del equipo confirmará con usted los productos, cantidades y detalles de entrega." },
  },
  {
    group: "ordering",
    q: { en: "Do you speak Spanish?", es: "¿Hablan español?" },
    a: { en: "Sí. Our team serves families in Spanish and English.", es: "Sí. Nuestro equipo atiende a las familias en español e inglés." },
  },
  {
    group: "ordering",
    q: { en: "Can a family member or caregiver order for someone else?", es: "¿Un familiar o cuidador puede pedir por otra persona?" },
    a: { en: "Yes. Many of our orders are placed by sons, daughters, spouses and caregivers. Some insurance-billed orders need the patient's authorization; we'll explain exactly what's needed.", es: "Sí. Muchos de nuestros pedidos los hacen hijos, hijas, esposos y cuidadores. Algunos pedidos que se cobran al seguro requieren la autorización del paciente; le explicamos exactamente qué se necesita." },
  },
  {
    group: "insurance",
    q: { en: "Do you accept insurance?", es: "¿Aceptan seguro médico?" },
    a: { en: "Coverage depends on your plan and the product. Send us your plan name with your request and we'll tell you what can be billed and what your private-pay options are before anything is ordered.", es: "La cobertura depende de su plan y del producto. Envíenos el nombre de su plan con su solicitud y le diremos qué se puede cobrar al seguro y cuáles son las opciones de pago particular antes de hacer el pedido." },
  },
  {
    group: "insurance",
    q: { en: "Do I need a prescription?", es: "¿Necesito receta médica?" },
    a: { en: "You don't need a prescription to buy most products with private pay. Insurance plans usually require a prescription and supporting documents from your doctor — we can coordinate with your doctor's office for you.", es: "No necesita receta para comprar la mayoría de los productos con pago particular. Los seguros normalmente piden receta y documentos de su médico; nosotros podemos coordinar con el consultorio por usted." },
  },
  {
    group: "insurance",
    q: { en: "Can I pay out of pocket?", es: "¿Puedo pagar sin seguro?" },
    a: { en: "Yes. Private pay is available for all products. Ask us for a quote.", es: "Sí. Todos los productos están disponibles con pago particular. Pídanos una cotización." },
  },
  {
    group: "delivery",
    q: { en: "Do you deliver?", es: "¿Hacen entregas a domicilio?" },
    a: { en: "Yes. We deliver across El Paso and nearby communities including Horizon City, Socorro, San Elizario, Canutillo and Sunland Park. Large equipment is delivered and set up in your home.", es: "Sí. Entregamos en todo El Paso y comunidades cercanas como Horizon City, Socorro, San Elizario, Canutillo y Sunland Park. El equipo grande se entrega e instala en su casa." },
  },
  {
    group: "delivery",
    q: { en: "Is delivery discreet?", es: "¿La entrega es discreta?" },
    a: { en: "Yes. Incontinence products are delivered in plain packaging.", es: "Sí. Los productos para incontinencia se entregan en empaque discreto." },
  },
  {
    group: "delivery",
    q: { en: "Can I get a recurring monthly delivery?", es: "¿Puedo recibir entregas cada mes?" },
    a: { en: "Yes. We set up a monthly schedule for incontinence and personal care supplies and contact you before each delivery to confirm quantities.", es: "Sí. Programamos entregas mensuales de productos para incontinencia y cuidado personal y le contactamos antes de cada entrega para confirmar cantidades." },
  },
  {
    group: "products",
    q: { en: "What brands do you carry?", es: "¿Qué marcas manejan?" },
    a: { en: "We carry premium incontinence products including the Presto® line, plus trusted brands of wheelchairs, walkers, beds and bathroom safety equipment. If you need a specific brand, ask us.", es: "Manejamos productos premium para incontinencia, incluida la línea Presto®, además de marcas confiables de sillas de ruedas, andaderas, camas y equipo para el baño. Si necesita una marca específica, pregúntenos." },
  },
  {
    group: "products",
    q: { en: "Can you help me choose the right product?", es: "¿Me pueden ayudar a elegir el producto correcto?" },
    a: { en: "Absolutely — that's what we're here for. Tell us about the person's needs, size and routine and we'll recommend options. For medical questions, always check with the person's doctor.", es: "Claro, para eso estamos. Cuéntenos sobre las necesidades, la talla y la rutina de la persona y le recomendamos opciones. Para preguntas médicas, consulte siempre con su doctor." },
  },
  {
    group: "products",
    q: { en: "Do you work with doctors, hospitals and case managers?", es: "¿Trabajan con doctores, hospitales y coordinadores de casos?" },
    a: { en: "Yes. Providers can send referrals through our referral page and we'll keep them updated on the order status.", es: "Sí. Los proveedores pueden enviar referencias desde nuestra página de referencias y les mantenemos informados del estado del pedido." },
  },
];

export const faqGroups: Record<(typeof faqs)[number]["group"], L> = {
  ordering: { en: "Ordering", es: "Pedidos" },
  insurance: { en: "Insurance & payment", es: "Seguro y pago" },
  delivery: { en: "Delivery", es: "Entregas" },
  products: { en: "Products", es: "Productos" },
};

/* ------------------------------------------------------------------ */
/* Guides — evergreen articles for search                              */
/* General information only; not medical advice.                       */
/* ------------------------------------------------------------------ */

export type Guide = {
  slug: string;
  title: L;
  description: L;
  minutes: number;
  sections: { h: L; p: L[] }[];
};

export const guides: Guide[] = [
  {
    slug: "choosing-adult-incontinence-products",
    minutes: 5,
    title: { en: "How to choose adult incontinence products: briefs, underwear or pads?", es: "Cómo elegir productos para incontinencia: ¿pañal, ropa interior o toalla?" },
    description: {
      en: "A plain-language guide for families and caregivers on choosing the right style, absorbency and size of incontinence product.",
      es: "Guía sencilla para familias y cuidadores sobre cómo elegir el estilo, la absorción y la talla del producto para incontinencia.",
    },
    sections: [
      {
        h: { en: "Start with the person's routine", es: "Empiece por la rutina de la persona" },
        p: [
          { en: "Is the person mostly active and able to use the bathroom with some help, or do they spend most of the day in a bed or chair? Active users usually prefer protective underwear that pulls on like regular underwear. People who need help changing often do better with tab-style briefs, which can be changed while lying down.", es: "¿La persona es activa y puede ir al baño con algo de ayuda, o pasa la mayor parte del día en cama o en silla? Las personas activas suelen preferir ropa interior protectora que se pone como ropa interior normal. Quienes necesitan ayuda para cambiarse suelen estar mejor con pañales de cintas, que se cambian acostados." },
        ],
      },
      {
        h: { en: "Match the absorbency to the need", es: "Elija la absorción según la necesidad" },
        p: [
          { en: "Light leaks can often be handled with pads or liners worn inside regular underwear. Moderate to heavy needs call for briefs or protective underwear rated for higher absorbency. For overnight, many families add a booster pad and an underpad on the bed.", es: "Las fugas ligeras muchas veces se manejan con toallas o protectores dentro de la ropa interior. Las necesidades moderadas a altas requieren pañales o ropa interior de mayor absorción. Para la noche, muchas familias agregan un refuerzo absorbente y un protector de cama." },
        ],
      },
      {
        h: { en: "Get the size right", es: "Acierte con la talla" },
        p: [
          { en: "Most leaks come from the wrong size, not the wrong product. Measure the waist and the widest part of the hips, and use the larger number with the brand's size chart. A product that's too big leaves gaps; one that's too small can be uncomfortable.", es: "La mayoría de las fugas se deben a una talla incorrecta, no al producto. Mida la cintura y la parte más ancha de la cadera y use la medida mayor con la tabla de tallas de la marca. Un producto muy grande deja huecos; uno muy chico puede ser incómodo." },
        ],
      },
      {
        h: { en: "Protect the skin", es: "Proteja la piel" },
        p: [
          { en: "Change products promptly, cleanse gently with no-rinse wipes or washcloths, and ask the person's doctor or nurse about barrier creams. If you notice redness or skin breakdown, contact their healthcare provider.", es: "Cambie el producto a tiempo, limpie suavemente con toallitas o paños y pregunte al doctor o enfermera sobre cremas protectoras. Si nota enrojecimiento o lesiones en la piel, comuníquese con su proveedor de salud." },
        ],
      },
      {
        h: { en: "We can help", es: "Le podemos ayudar" },
        p: [
          { en: "Call (915) 594-3333 or send a request and tell us about the person's routine and size. We'll recommend options and can set up a monthly delivery.", es: "Llame al (915) 594-3333 o envíe una solicitud y cuéntenos la rutina y la talla de la persona. Le recomendamos opciones y podemos programar entregas mensuales." },
        ],
      },
    ],
  },
  {
    slug: "home-safety-checklist",
    minutes: 4,
    title: { en: "Home safety checklist for older adults and caregivers", es: "Lista de seguridad en casa para adultos mayores y cuidadores" },
    description: {
      en: "Room-by-room ideas to make a home safer for an older adult or someone returning from the hospital.",
      es: "Ideas cuarto por cuarto para que la casa sea más segura para un adulto mayor o alguien que regresa del hospital.",
    },
    sections: [
      {
        h: { en: "Bathroom", es: "Baño" },
        p: [
          { en: "Consider a shower chair or transfer bench, a hand-held shower, a raised toilet seat or 3-in-1 commode, non-slip mats, and grab bars installed into the wall studs (towel racks are not grab bars).", es: "Considere una silla para regadera o banco de transferencia, regadera de mano, asiento elevado o cómodo 3 en 1, tapetes antiderrapantes y barras de apoyo fijadas a la pared (los toalleros no son barras de apoyo)." },
        ],
      },
      {
        h: { en: "Bedroom", es: "Recámara" },
        p: [
          { en: "Keep a clear path from bed to bathroom, add night lights, and keep a phone within reach of the bed. For someone who spends a lot of time in bed, an adjustable home hospital bed makes care easier and safer for the caregiver.", es: "Deje un camino despejado de la cama al baño, ponga luces de noche y tenga un teléfono al alcance de la cama. Para alguien que pasa mucho tiempo en cama, una cama de hospital ajustable facilita y hace más seguro el cuidado." },
        ],
      },
      {
        h: { en: "Living areas", es: "Áreas comunes" },
        p: [
          { en: "Remove loose rugs and cords, make sure chairs are a comfortable height to stand up from, and keep frequently used items between waist and shoulder height. A reacher helps avoid bending and climbing.", es: "Quite tapetes sueltos y cables, asegúrese de que las sillas tengan una altura cómoda para levantarse y mantenga los objetos de uso frecuente entre la cintura y los hombros. Una pinza alcanzadora ayuda a no agacharse ni subirse a nada." },
        ],
      },
      {
        h: { en: "Getting around", es: "Para moverse" },
        p: [
          { en: "Ask the person's doctor or therapist which mobility aid fits them best — a cane, walker, rollator or wheelchair — and have it adjusted to the right height.", es: "Pregunte al doctor o terapeuta qué equipo de movilidad le conviene más (bastón, andadera, andadera con asiento o silla de ruedas) y ajústelo a la altura correcta." },
        ],
      },
    ],
  },
  {
    slug: "insurance-and-home-medical-equipment",
    minutes: 4,
    title: { en: "How insurance works for home medical equipment and supplies", es: "Cómo funciona el seguro para equipo médico y suministros en casa" },
    description: {
      en: "What to expect when you want your plan to help pay for incontinence supplies or medical equipment, and what we need from you.",
      es: "Qué esperar cuando quiere que su seguro ayude a pagar productos para incontinencia o equipo médico, y qué necesitamos de usted.",
    },
    sections: [
      {
        h: { en: "Every plan is different", es: "Cada plan es diferente" },
        p: [
          { en: "Medicare, Medicaid, managed-care and private plans each have their own rules about which products are covered, how many per month, and which suppliers they work with. The only way to know for sure is to check your specific plan — which we can do for you.", es: "Medicare, Medicaid, los planes administrados y los seguros privados tienen sus propias reglas sobre qué productos cubren, cuántos al mes y con qué proveedores trabajan. La única forma de saberlo con certeza es revisar su plan específico, y nosotros podemos hacerlo por usted." },
        ],
      },
      {
        h: { en: "What's usually required", es: "Lo que normalmente se requiere" },
        p: [
          { en: "Most plans ask for a prescription or order from the doctor, notes that explain why the item is needed, and sometimes a prior authorization. We coordinate with the doctor's office to collect these documents.", es: "La mayoría de los planes piden una receta u orden del médico, notas que expliquen por qué se necesita el producto y a veces una autorización previa. Nosotros coordinamos con el consultorio para reunir estos documentos." },
        ],
      },
      {
        h: { en: "How we help", es: "Cómo le ayudamos" },
        p: [
          { en: "Send a coverage request with the plan name and the products you need. We'll tell you what's possible, what documents are missing, and what a private-pay option would cost — before anything is ordered. Please don't send medical records through the website form; we'll arrange a secure way to receive documents.", es: "Envíe una solicitud de cobertura con el nombre del plan y los productos que necesita. Le diremos qué es posible, qué documentos faltan y cuánto costaría con pago particular, antes de hacer cualquier pedido. Por favor no envíe expedientes médicos por el formulario del sitio; le indicaremos una forma segura de recibir documentos." },
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* UI strings                                                          */
/* ------------------------------------------------------------------ */

export const ui = {
  nav: {
    products: { en: "Products", es: "Productos" },
    insurance: { en: "Insurance", es: "Seguro" },
    about: { en: "About", es: "Nosotros" },
    faq: { en: "FAQ", es: "Preguntas" },
    guides: { en: "Guides", es: "Guías" },
    areas: { en: "Service Areas", es: "Zonas de Servicio" },
    referrals: { en: "For Providers", es: "Para Proveedores" },
    contact: { en: "Contact", es: "Contacto" },
    request: { en: "Request supplies", es: "Solicitar productos" },
    call: { en: "Call", es: "Llamar" },
  },
  home: {
    eyebrow: { en: "El Paso's home medical equipment partner", es: "Su aliado en equipo médico para el hogar en El Paso" },
    h1a: { en: "Care at home,", es: "Cuidado en casa," },
    h1b: { en: "delivered with heart.", es: "entregado con el corazón." },
    lead: {
      en: "Premium incontinence supplies and home medical equipment for El Paso families — chosen with you, delivered to your door, and supported in English and Spanish.",
      es: "Productos premium para incontinencia y equipo médico para el hogar para las familias de El Paso: los elegimos con usted, los llevamos a su puerta y le atendemos en español e inglés.",
    },
    ctaPrimary: { en: "Request supplies", es: "Solicitar productos" },
    ctaSecondary: { en: "Check my coverage", es: "Revisar mi cobertura" },
    trust1: { en: "Serving El Paso since 2011", es: "Atendiendo a El Paso desde 2011" },
    trust2: { en: "Bilingual team", es: "Equipo bilingüe" },
    trust3: { en: "Discreet home delivery", es: "Entrega discreta a domicilio" },
    catsTitle: { en: "Everything you need to care for someone at home", es: "Todo lo que necesita para cuidar a alguien en casa" },
    catsLead: { en: "From monthly incontinence supplies to a hospital bed set up in the bedroom.", es: "Desde productos para incontinencia cada mes hasta una cama de hospital instalada en la recámara." },
    howTitle: { en: "How it works", es: "Cómo funciona" },
    steps: [
      { h: { en: "Tell us what you need", es: "Díganos qué necesita" }, p: { en: "Call, text or send a request online — it takes two minutes.", es: "Llame, escriba o envíe su solicitud en línea; toma dos minutos." } },
      { h: { en: "We check options & coverage", es: "Revisamos opciones y cobertura" }, p: { en: "We confirm sizes, quantities, your plan and private-pay pricing.", es: "Confirmamos tallas, cantidades, su plan y precios de pago particular." } },
      { h: { en: "Delivered to your door", es: "Entregado en su puerta" }, p: { en: "Discreet delivery, equipment set up, and refills on schedule.", es: "Entrega discreta, equipo instalado y resurtido a tiempo." } },
    ],
    incTitle: { en: "Premium incontinence care, on autopilot", es: "Cuidado premium para la incontinencia, sin preocupaciones" },
    incLead: {
      en: "We specialize in premium absorbent products like the Presto® line. Get the right fit the first time and a monthly delivery that shows up before you run out.",
      es: "Nos especializamos en productos absorbentes premium como la línea Presto®. Acierte con la talla desde el inicio y reciba una entrega mensual antes de que se le acabe.",
    },
    incBullets: [
      { en: "Fitting help by phone, in English or Spanish", es: "Ayuda con la talla por teléfono, en español o inglés" },
      { en: "Briefs, pull-ups, pads, underpads and wipes", es: "Pañales, calzones, toallas, protectores de cama y toallitas" },
      { en: "Recurring monthly delivery in plain packaging", es: "Entrega mensual en empaque discreto" },
    ],
    providersTitle: { en: "Doctors, hospitals & case managers", es: "Doctores, hospitales y coordinadores de casos" },
    providersLead: {
      en: "Send referrals in seconds and get status updates. We coordinate documents and keep your patient informed in their language.",
      es: "Envíe referencias en segundos y reciba actualizaciones. Coordinamos documentos y mantenemos informado a su paciente en su idioma.",
    },
    providersCta: { en: "Send a referral", es: "Enviar una referencia" },
    ownerTitle: { en: "Locally owned. Personally led.", es: "Empresa local, dirigida personalmente." },
    faqTitle: { en: "Common questions", es: "Preguntas frecuentes" },
    faqAll: { en: "See all questions", es: "Ver todas las preguntas" },
    areasTitle: { en: "Delivering across the Borderland", es: "Entregamos en toda la región fronteriza" },
    ctaBandTitle: { en: "Need supplies this week?", es: "¿Necesita productos esta semana?" },
    ctaBandLead: { en: "Talk to a real person in El Paso — en español o en inglés.", es: "Hable con una persona real en El Paso, en español o en inglés." },
  },
  common: {
    learnMore: { en: "Learn more", es: "Ver más" },
    whatWeCarry: { en: "What we carry", es: "Lo que manejamos" },
    whoFor: { en: "Who it's for", es: "Para quién es" },
    related: { en: "Questions about this", es: "Preguntas sobre esto" },
    readGuide: { en: "Read guide", es: "Leer guía" },
    minRead: { en: "min read", es: "min de lectura" },
    hours: { en: "Hours", es: "Horario" },
    address: { en: "Address", es: "Dirección" },
    phone: { en: "Phone", es: "Teléfono" },
    directions: { en: "Get directions", es: "Cómo llegar" },
    home: { en: "Home", es: "Inicio" },
    notAdvice: {
      en: "This guide is general information, not medical advice. Always follow the guidance of the person's doctor or healthcare provider.",
      es: "Esta guía es información general, no consejo médico. Siga siempre las indicaciones del médico o proveedor de salud de la persona.",
    },
    zips: { en: "ZIP codes we serve", es: "Códigos postales que atendemos" },
  },
  footer: {
    blurb: {
      en: "Premium incontinence products and home medical equipment for El Paso families. Locally owned and bilingual.",
      es: "Productos premium para incontinencia y equipo médico para el hogar para las familias de El Paso. Empresa local y bilingüe.",
    },
    privacy: { en: "Privacy", es: "Privacidad" },
    rights: { en: "All rights reserved.", es: "Todos los derechos reservados." },
    disclaimer: {
      en: "Information on this site is general and is not medical advice. Insurance coverage varies by plan.",
      es: "La información de este sitio es general y no es consejo médico. La cobertura varía según el plan.",
    },
  },
} as const;
