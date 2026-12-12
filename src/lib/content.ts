/**
 * All copy lives here, separate from presentation (design doc §11).
 * Spanish first; English mirrors the same shape.
 * Everything is DRAFT copy for client review — no confirmed room names,
 * prices, amenities or inclusions are asserted.
 */
export type Locale = "es" | "en";

const es = {
  nav: {
    links: [
      { id: "equipetrol", label: "El hotel" },
      { id: "habitaciones", label: "Habitaciones" },
      { id: "rooftop", label: "Rooftop" },
      { id: "desayuno", label: "Desayuno" },
      { id: "ubicacion", label: "Ubicación" },
    ],
    book: "Reservar",
    menu: "Menú",
    close: "Cerrar",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Equipetrol · Santa Cruz de la Sierra",
    title: ["Por encima de la ciudad.", "Cerca de todo."],
    intro:
      "Un hotel contemporáneo en el corazón de Equipetrol, pensado para descansar, trabajar y descubrir Santa Cruz.",
    primary: "Consultar disponibilidad",
    secondary: "Explorar el hotel",
    scroll: "Desliza para descubrir",
  },
  intro: {
    label: "01 — El lugar",
    title: "Tu espacio en el corazón de Equipetrol.",
    body:
      "Arquitectura limpia, luz natural y una ubicación que te acerca a los restaurantes, oficinas y la vida de la ciudad. Delfines Collection combina la calidez de la hospitalidad cruceña con el estándar de Mercure.",
    stats: [
      { value: "Equipetrol", label: "Barrio" },
      { value: "Rooftop", label: "Piscina en la azotea" },
      { value: "Mercure", label: "Accor" },
    ],
  },
  rooms: {
    label: "02 — Habitaciones",
    title: "Espacios para sentirte bien.",
    intro:
      "Habitaciones serenas, con textiles suaves y luz natural. Los nombres y categorías finales se confirmarán con el hotel.",
    cta: "Ver habitaciones",
    items: [
      {
        key: "roomKing",
        name: "Habitación con cama grande",
        note: "Categoría por confirmar",
        body: "Un refugio tranquilo con cabecero tapizado, rincón de lectura y cortinas que dejan pasar la luz justa.",
      },
      {
        key: "roomDouble",
        name: "Habitación con dos camas",
        note: "Categoría por confirmar",
        body: "Amplitud para viajar acompañado, con ropa de cama blanca y una paleta cálida y serena.",
      },
      {
        key: "roomBalcony",
        name: "Habitación con balcón",
        note: "Categoría por confirmar",
        body: "Luz de Santa Cruz y aire exterior: un espacio luminoso que se abre a la ciudad.",
      },
    ],
  },
  rooftop: {
    label: "03 — Rooftop",
    title: "Una pausa sobre Santa Cruz.",
    body:
      "Agua, cielo y el skyline de la ciudad. La piscina en la azotea es el momento más tranquilo del día.",
    caption: "Piscina en la azotea del hotel",
    textureNote: "Efecto de agua decorativo",
  },
  breakfast: {
    label: "04 — Desayuno",
    title: "Mañanas sin prisa.",
    body:
      "Fruta fresca, sabores locales y un espacio cálido para empezar el día. Detalles del servicio por confirmar con el hotel.",
    cta: "Más sobre el desayuno",
    detailLabel: "Recepción",
    detail: "Una bienvenida con identidad: el amarillo Delfines desde el primer momento.",
  },
  location: {
    label: "05 — Ubicación",
    title: "Santa Cruz, a tus pies.",
    body:
      "Equipetrol es el barrio más dinámico de la ciudad: gastronomía, negocios y vida nocturna a pocos pasos.",
    addressLabel: "Dirección",
    address: "Equipetrol, Santa Cruz de la Sierra, Bolivia",
    addressNote: "Dirección exacta por confirmar",
    directions: "Ver ubicación",
    videoNote: "Imágenes ilustrativas de Santa Cruz — no corresponden a la vista del hotel.",
    nearby: [
      { label: "Restaurantes y cafés", value: "Equipetrol" },
      { label: "Centro de negocios", value: "Zona Norte" },
      { label: "Aeropuerto Viru Viru", value: "Por confirmar" },
    ],
  },
  closing: {
    title: "Tu próxima estancia comienza aquí.",
    body: "Consulta fechas disponibles o escríbenos para planificar tu visita.",
    primary: "Consultar disponibilidad",
    secondary: "Contactar al hotel",
  },
  booking: {
    title: "Consultar disponibilidad",
    demo: "Demostración — sin conexión a reservas",
    demoBody:
      "Este panel es un concepto visual. No muestra disponibilidad ni precios reales y no realiza reservas.",
    checkIn: "Llegada",
    checkOut: "Salida",
    guests: "Huéspedes",
    guestOption: (n: number) => (n === 1 ? "1 huésped" : `${n} huéspedes`),
    selectDates: "Selecciona fechas",
    submit: "Continuar (demo)",
    toast: "Demo: aquí se conectará el motor de reservas aprobado.",
  },
  footer: {
    tagline: "Por encima de la ciudad. Cerca de todo.",
    demo: "Sitio de demostración de diseño. Copys, imágenes y enlaces sujetos a aprobación del cliente.",
    credits: "Fotografías del hotel: listados Accor. Videos de ciudad y agua: Pexels.",
    rights: "Delfines Collection Hotel by Mercure",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  nav: {
    links: [
      { id: "equipetrol", label: "The hotel" },
      { id: "habitaciones", label: "Rooms" },
      { id: "rooftop", label: "Rooftop" },
      { id: "desayuno", label: "Breakfast" },
      { id: "ubicacion", label: "Location" },
    ],
    book: "Book",
    menu: "Menu",
    close: "Close",
    language: "Language",
  },
  hero: {
    eyebrow: "Equipetrol · Santa Cruz de la Sierra",
    title: ["Above the city.", "Close to everything."],
    intro:
      "A contemporary hotel in the heart of Equipetrol, designed for resting, working and discovering Santa Cruz.",
    primary: "Check availability",
    secondary: "Explore the hotel",
    scroll: "Scroll to discover",
  },
  intro: {
    label: "01 — The place",
    title: "Your place in the heart of Equipetrol.",
    body:
      "Clean architecture, natural light and a location close to the city's restaurants, offices and life. Delfines Collection pairs the warmth of Santa Cruz hospitality with the Mercure standard.",
    stats: [
      { value: "Equipetrol", label: "Neighborhood" },
      { value: "Rooftop", label: "Rooftop pool" },
      { value: "Mercure", label: "Accor" },
    ],
  },
  rooms: {
    label: "02 — Rooms",
    title: "Spaces to feel good.",
    intro:
      "Serene rooms with soft textiles and natural light. Final names and categories will be confirmed with the hotel.",
    cta: "View rooms",
    items: [
      {
        key: "roomKing",
        name: "Room with a large bed",
        note: "Category to be confirmed",
        body: "A quiet retreat with an upholstered headboard, a reading corner and curtains that let in just the right light.",
      },
      {
        key: "roomDouble",
        name: "Room with two beds",
        note: "Category to be confirmed",
        body: "Space to travel together, with white linens and a warm, calm palette.",
      },
      {
        key: "roomBalcony",
        name: "Room with balcony",
        note: "Category to be confirmed",
        body: "Santa Cruz light and fresh air: a bright space that opens to the city.",
      },
    ],
  },
  rooftop: {
    label: "03 — Rooftop",
    title: "A pause above Santa Cruz.",
    body: "Water, sky and the city skyline. The rooftop pool is the calmest moment of the day.",
    caption: "The hotel's rooftop pool",
    textureNote: "Decorative water effect",
  },
  breakfast: {
    label: "04 — Breakfast",
    title: "Unhurried mornings.",
    body:
      "Fresh fruit, local flavors and a warm space to start the day. Service details to be confirmed with the hotel.",
    cta: "More about breakfast",
    detailLabel: "Reception",
    detail: "A welcome with identity: Delfines yellow from the very first moment.",
  },
  location: {
    label: "05 — Location",
    title: "Santa Cruz at your feet.",
    body:
      "Equipetrol is the city's most dynamic neighborhood: dining, business and nightlife just steps away.",
    addressLabel: "Address",
    address: "Equipetrol, Santa Cruz de la Sierra, Bolivia",
    addressNote: "Exact address to be confirmed",
    directions: "View location",
    videoNote: "Illustrative footage of Santa Cruz — not the view from the hotel.",
    nearby: [
      { label: "Restaurants & cafés", value: "Equipetrol" },
      { label: "Business district", value: "Zona Norte" },
      { label: "Viru Viru Airport", value: "To be confirmed" },
    ],
  },
  closing: {
    title: "Your next stay begins here.",
    body: "Check available dates or write to us to plan your visit.",
    primary: "Check availability",
    secondary: "Contact the hotel",
  },
  booking: {
    title: "Check availability",
    demo: "Demo — not connected to reservations",
    demoBody:
      "This panel is a visual concept. It shows no real availability or prices and makes no bookings.",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    guestOption: (n: number) => (n === 1 ? "1 guest" : `${n} guests`),
    selectDates: "Select dates",
    submit: "Continue (demo)",
    toast: "Demo: the approved booking engine will connect here.",
  },
  footer: {
    tagline: "Above the city. Close to everything.",
    demo: "Design demo site. Copy, imagery and links subject to client approval.",
    credits: "Hotel photography: Accor listings. City and water footage: Pexels.",
    rights: "Delfines Collection Hotel by Mercure",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { es, en };
