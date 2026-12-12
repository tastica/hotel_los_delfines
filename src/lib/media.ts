/**
 * Asset manifest with provenance (design doc §9).
 * Hotel photos: Accor / hotel listings — confirm rights before production.
 * Stock video: Pexels — illustrative city/water context only, NOT the hotel.
 */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: { es: string; en: string };
  source: string;
};

export const photos = {
  facade: {
    src: "/media/photos/facade.jpg",
    width: 2048,
    height: 1536,
    alt: {
      es: "Fachada del Delfines Collection Hotel al atardecer, con ventanales azules y el letrero iluminado",
      en: "Delfines Collection Hotel facade at dusk, with blue glass windows and the illuminated sign",
    },
    source: "Accor listing",
  },
  reception: {
    src: "/media/photos/reception.jpg",
    width: 2048,
    height: 1536,
    alt: {
      es: "Recepción del hotel con el monograma D amarillo sobre muro de piedra oscura",
      en: "Hotel reception with the yellow D monogram on a dark stone wall",
    },
    source: "Accor listing",
  },
  poolRooftop: {
    src: "/media/photos/pool-rooftop.jpg",
    width: 2048,
    height: 1536,
    alt: {
      es: "Piscina en la azotea con vista al skyline de Santa Cruz bajo cielo azul",
      en: "Rooftop pool overlooking the Santa Cruz skyline under a blue sky",
    },
    source: "Accor listing",
  },
  poolAlternate: {
    src: "/media/photos/pool-alternate.jpg",
    width: 996,
    height: 750,
    alt: {
      es: "Piscina de la azotea con nubes y edificios de la ciudad",
      en: "Rooftop pool with clouds and city buildings",
    },
    source: "Hotel listing (centraldereservas)",
  },
  roomKing: {
    src: "/media/photos/room-king.jpg",
    width: 2048,
    height: 1536,
    alt: {
      es: "Habitación con cama grande, cabecero tapizado y sillones mostaza",
      en: "Room with a large bed, upholstered headboard and mustard armchairs",
    },
    source: "Accor listing",
  },
  roomDouble: {
    src: "/media/photos/room-double.jpg",
    width: 2048,
    height: 1536,
    alt: {
      es: "Habitación con dos camas y ropa de cama blanca",
      en: "Room with two beds and white linens",
    },
    source: "Accor listing",
  },
  roomBalcony: {
    src: "/media/photos/room-balcony.jpg",
    width: 2048,
    height: 1536,
    alt: {
      es: "Habitación luminosa con dos camas y acceso a balcón",
      en: "Bright room with two beds and balcony access",
    },
    source: "Accor listing",
  },
  breakfast: {
    src: "/media/photos/breakfast.jpg",
    width: 2048,
    height: 1536,
    alt: {
      es: "Buffet de desayuno con frutas, postres y flores",
      en: "Breakfast buffet with fruit, desserts and flowers",
    },
    source: "Accor listing",
  },
} satisfies Record<string, Photo>;

export const videos = {
  aerialA: {
    src: "/media/video/santa-cruz-aerial-15962884.mp4",
    poster: "/media/video/santa-cruz-aerial-15962884-poster.jpg",
    width: 1280,
    height: 720,
    credit: "Steven HAuse / Pexels — vista ilustrativa de Santa Cruz",
  },
  aerialB: {
    src: "/media/video/santa-cruz-aerial-15962893.mp4",
    poster: "/media/video/santa-cruz-aerial-15962893-poster.jpg",
    width: 1280,
    height: 720,
    credit: "Steven HAuse / Pexels — vista ilustrativa de Santa Cruz",
  },
  water: {
    src: "/media/video/water-ripples.mp4",
    poster: "/media/video/water-ripples-poster.jpg",
    width: 360,
    height: 640,
    credit: "Pexels — textura genérica de agua, no es la piscina del hotel",
  },
} as const;

export const logo = {
  src: "/brand/delfines-logo.webp",
  width: 624,
  height: 624,
  alt: "Delfines Collection Hotel by Mercure",
};

/** Same supplied mark with only the white margin trimmed (mark itself untouched). 405 × 510. */
export const logoTrim = {
  src: "/brand/delfines-logo-trim.webp",
  width: 405,
  height: 510,
  alt: "Delfines Collection Hotel by Mercure",
};
