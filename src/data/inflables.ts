/**
 * src/data/inflables.ts
 * Catálogo canónico de inflables BRINCOLINS.
 * Fuente única de verdad para precios, specs, imágenes y slugs.
 *
 * Consumir desde:
 *  - src/pages/cotizar/index.astro (selector de formulario)
 *  - src/pages/inflables/*.astro   (product schema, hero specs)
 *  - src/components/ProductCard.astro
 *  - src/components/QuickNav.astro
 */

export interface Inflable {
  slug:        string;
  name:        string;
  price:       string;    // formato "$X,XXX" para display
  priceNumber: number;    // número para schema / ordenamiento
  size:        string;    // medidas del inflable: largo×ancho×alto
  /** Área libre de instalación; se confirma al cotizar. */
  spaceRequired: string;
  /** Altura libre necesaria: alto del inflable + 0.7 m. Determina si cabe bajo techo. */
  heightClearance: string;
  /** true si la altura libre requerida (publicada en heightClearance) permite
      instalarlo en interiores (salón, terraza techada, departamento con techo
      estándar de 2.4-3 m). "confirmar" cuando no hay altura libre publicada que
      lo respalde: la instalación bajo techo se confirma al cotizar según la
      altura libre del lugar. Mostrarlo siempre con interiorTexto(). */
  indoor:      boolean | "confirmar";
  ages:        string;
  capacity:    string;
  installTime: string;
  image:       string;    // ruta relativa a /public
  description: string;
  category:    "pequeño" | "mediano" | "grande" | "premium";
  active:      boolean;
  /** Imágenes de galería adicionales (opcionales) */
  gallery?:    string[];
}

/* ──────────────────────────────────────────────────────────────
   Política de precios — UNA sola redacción para todo el sitio
   ──────────────────────────────────────────────────────────────
   Antes había dos fuentes en conflicto: las 8 fichas de producto
   mostraban "+ IVA" mientras las otras 133 páginas prometían
   "el precio final, sin cargos ocultos". Un Castillo de Princesas
   pasaba de un precio anterior a otro sin avisar.
   ────────────────────────────────────────────────────────────── */
export const PRICE_NOTE       = "+ IVA si requieres factura";
export const PRICE_NOTE_LONG  = "Los precios son netos. Si necesitas factura, se agrega el 16% de IVA.";

/* Requisitos operativos comunes a todos los modelos. Estaban repetidos
   a mano en ~10 archivos y derivaban entre sí. */
export const REQ_POWER   = "Toma de corriente de 110V a menos de 20 m del área de instalación";
export const REQ_SURFACE = "Superficie plana y despejada, sin vidrio ni objetos punzantes";
export const REQ_ADULT   = "Supervisión de una persona adulta durante todo el evento";

export const INFLABLES: Inflable[] = [
  {
    slug:        "mini-castillo",
    name:        "Castillo Baby",
    price:       "$1,400",
    priceNumber: 1400,
    size:        "2.5×2×2m",
    spaceRequired:   "Se confirma al cotizar",
    heightClearance: "2.5 m",
    indoor:      true,
    ages:        "1 a 3 años",
    capacity:    "Se confirma al cotizar",
    installTime: "15 minutos",
    image:       "/img/inflables/mini-castillo.avif",
    description: "El Castillo Baby es el inflable ideal para los más pequeños. Tamaño compacto perfecto para interiores, terrazas y espacios reducidos. Diseñado para bebés y niños de 1 a 3 años.",
    category:    "pequeño",
    active:      true,
    gallery: [
      "/img/inflables/mini-castillo-primer-cumpleanos-bebe.avif",
      "/img/inflables/mini-castillo-interior-departamento-cdmx.avif",
      "/img/inflables/mini-castillo-salon-bebe-renta.avif",
      "/img/inflables/mini-castillo-fiesta-interior-pequeno.avif",
    ],
  },
  {
    slug:        "dragones-rojos",
    name:        "Dragones Rojos",
    price:       "$1,600",
    priceNumber: 1600,
    size:        "5×3×2.80m",
    spaceRequired:   "Se confirma al cotizar",
    heightClearance: "4.5 m",
    indoor:      false,
    ages:        "3 a 8 años",
    capacity:    "Se confirma al cotizar",
    installTime: "20 minutos",
    image:       "/img/inflables/dragones-rojos.avif",
    description: "El inflable Dragones Rojos es el más rentado en CDMX. Con dos dragones rojos, resbaladilla integrada y mallas de seguridad laterales.",
    category:    "mediano",
    active:      true,
  },
  {
    slug:        "castillo-princesas",
    name:        "Castillo de Princesas",
    price:       "$1,800",
    priceNumber: 1800,
    size:        "5×3.30×3m",
    spaceRequired:   "Se confirma al cotizar",
    heightClearance: "4.2 m",
    indoor:      false,
    ages:        "2 a 10 años",
    capacity:    "Se confirma al cotizar",
    installTime: "20 minutos",
    image:       "/img/inflables/castillo-princesas-resbaladilla-al-frente.avif",
    description: "El Castillo de Princesas es el inflable favorito para fiestas temáticas. Torres azul turquesa con punta rosa, rampa de entrada, resbaladilla ancha y mallas de seguridad.",
    category:    "mediano",
    active:      true,
    gallery: [
      "/img/inflables/castillo-princesas-cumpleanos-nina-cdmx.avif",
      "/img/inflables/castillo-princesas-fiesta-tematica-rosa.avif",
      "/img/inflables/castillo-princesas-jardin-exterior-fiesta.avif",
      "/img/inflables/castillo-princesas-salon-cumpleanos.avif",
    ],
  },
  {
    slug:        "mini-jungla",
    name:        "Jungla",
    price:       "$1,600",
    priceNumber: 1600,
    size:        "5×3×2.50m",
    spaceRequired:   "Se confirma al cotizar",
    heightClearance: "4.2 m",
    indoor:      false,
    ages:        "3 a 8 años",
    capacity:    "Se confirma al cotizar",
    installTime: "15 minutos",
    image:       "/img/inflables/mini-jungla.avif",
    description: "El inflable Jungla transporta a los niños a una aventura tropical. Con dinosaurios, palmeras y colores vibrantes de la selva, ideal para fiestas de animales y naturaleza.",
    category:    "mediano",
    active:      true,
    gallery: [
      "/img/inflables/mini-jungla-cumpleanos-aventura-cdmx.avif",
      "/img/inflables/mini-jungla-fiesta-tematica-selva.avif",
      "/img/inflables/mini-jungla-instalacion-jardin-cdmx.avif",
      "/img/inflables/mini-jungla-vista-frontal-cdmx.avif",
    ],
  },
  {
    slug:        "gusanitos",
    name:        "Gusanitos",
    price:       "$1,600",
    priceNumber: 1600,
    size:        "5×3×2.80m",
    spaceRequired:   "Se confirma al cotizar",
    heightClearance: "Se confirma al cotizar",
    // Mide 2.80 m de alto (igual que Dragones Rojos) y no tiene altura libre
    // publicada: el uso en interior no se afirma, se confirma al cotizar.
    indoor:      "confirmar",
    ages:        "2 a 8 años",
    capacity:    "Se confirma al cotizar",
    installTime: "20 minutos",
    image:       "/img/inflables/gusanitos.avif",
    description: "El inflable Gusanitos es un recorrido corto: los niños entran por un túnel verde, brincan bajo los arcos y bajan por una resbaladilla doble con dos gusanos sonrientes. Mide 5 metros de largo, como los demás modelos medianos, y funciona muy bien con grupos de edades mezcladas.",
    category:    "mediano",
    active:      true,
    gallery: [
      "/img/inflables/gusanitos-cumpleanos-infantil-cdmx.avif",
      "/img/inflables/gusanitos-colores-vibrantes-fiesta.avif",
      "/img/inflables/gusanitos-instalacion-jardin-cdmx.avif",
      "/img/inflables/gusanitos-kermess-escolar-cdmx.avif",
    ],
  },
  {
    slug:        "barco-pirata",
    name:        "Barco Pirata",
    price:       "$2,300",
    priceNumber: 2300,
    size:        "6×3.5×3.80m",
    spaceRequired:   "Se confirma al cotizar",
    heightClearance: "5.2 m",
    indoor:      false,
    ages:        "3 a 12 años",
    capacity:    "Se confirma al cotizar",
    installTime: "30 minutos",
    image:       "/img/inflables/barco-pirata-proa-morada.avif",
    description: "Renta de Barco Pirata inflable en CDMX y Edomex para fiestas temáticas. Proa con ancla, torre de popa con calavera y tobogán. Cotiza disponibilidad.",
    category:    "grande",
    active:      true,
    gallery: [
      "/img/inflables/barco-pirata-proa-morada-inflable-vista-frontal-cdmx.avif",
      "/img/inflables/barco-pirata-proa-morada-fiesta-tematica-pirata.avif",
      "/img/inflables/barco-pirata-proa-morada-instalacion-exterior-cdmx.avif",
      "/img/inflables/barco-pirata-proa-morada-tobogan-altura-fiesta-cdmx.avif",
    ],
  },
  {
    slug:        "castillo-blanco",
    name:        "Castillo Blanco",
    price:       "$2,600",
    priceNumber: 2600,
    size:        "5×7×4m",
    spaceRequired:   "Se confirma al cotizar",
    heightClearance: "4.7 m",
    indoor:      false,
    ages:        "3 a 12 años",
    capacity:    "Se confirma al cotizar",
    installTime: "30 minutos",
    image:       "/img/inflables/castillo-blanco.avif",
    description: "El Castillo Blanco es nuestro inflable premium para bodas, bautizos y XV años. Diseño blanco puro que se integra perfectamente con la decoración de eventos formales.",
    category:    "premium",
    active:      true,
    gallery: [
      "/img/inflables/castillo-blanco-boda-terraza-cdmx.avif",
      "/img/inflables/castillo-blanco-decoracion-elegante-cdmx.avif",
      "/img/inflables/castillo-blanco-instalacion-jardin-boda.avif",
      "/img/inflables/castillo-blanco-xv-anos-inflable-cdmx.avif",
    ],
  },
  {
    slug:        "extremo",
    name:        "Extremo",
    price:       "$2,500",
    priceNumber: 2500,
    size:        "8×4.5×3.50m",
    spaceRequired:   "Se confirma al cotizar",
    heightClearance: "4.5 m",
    indoor:      false,
    ages:        "3 a 12 años",
    capacity:    "Se confirma al cotizar",
    installTime: "30 minutos",
    image:       "/img/inflables/extremo.avif",
    description: "El circuito Extremo es el inflable de carreras del catálogo. Con 8 metros de largo, pista de obstáculos, tobogán doble y doble carril para competencias. Ideal para eventos corporativos y kermeses.",
    category:    "grande",
    active:      true,
    gallery: [
      "/img/inflables/extremo-circuito-completo-aereo.avif",
      "/img/inflables/extremo-carrera-doble-carril-cdmx.avif",
      "/img/inflables/extremo-instalacion-campo-grande.avif",
      "/img/inflables/extremo-kermess-escolar-cdmx.avif",
    ],
  },
];

/** Solo inflables activos, ordenados por precio ascendente */
export const INFLABLES_ACTIVOS = INFLABLES.filter(i => i.active).sort((a, b) => a.priceNumber - b.priceNumber);

/** Opciones para select de formulario */
export const INFLABLES_SELECT_OPTIONS = [...INFLABLES_ACTIVOS.map(i => ({
    value: i.name,
    label: `${i.name} — ${i.price}`,
  })),
  { value: "No estoy seguro", label: "No estoy seguro / Quiero asesoría" },
];

/** Encuentra un inflable por slug */
export function getInflableBySlug(slug: string): Inflable | undefined {
  return INFLABLES.find(i => i.slug === slug);
}

/** Número real de modelos activos. Había 3 cifras circulando por el sitio:
    "8 modelos", "más de 8 modelos" y "14 modelos". */
export const MODELOS_COUNT = INFLABLES_ACTIVOS.length;

/** Rango de precios para schema y copy: "$1400-$2600". */
export const PRICE_RANGE = "$1400-$2600";

/** Etiqueta y color de badge por modelo — los mismos que usa /inflables/,
    para que la tarjeta se vea igual en cualquier página que la consuma. */
export const BADGE: Record<string, { label: string; color: string }> = {
  "dragones-rojos":     { label: "Más rentado",  color: "castillo"  },
  "castillo-princesas": { label: "Princesas",    color: "princesas" },
  "mini-jungla":        { label: "Aventura",     color: "jungla"    },
  "gusanitos":          { label: "Tropical",     color: "jungla"    },
  "mini-castillo":      { label: "Para bebés",   color: "castillo"  },
  "barco-pirata":       { label: "Pirata",       color: "pirata"   },
  "extremo":            { label: "Obstáculos",   color: "extremo"   },
  "castillo-blanco":    { label: "Bodas y XV",   color: "bodas"     },
};

/** Texto único para el dato «apto para interiores» según el formato donde se pinta. */
export function interiorTexto(
  i: Pick<Inflable, "indoor">,
  forma: "ficha" | "tabla" | "chip" | "frase",
): string {
  const t = {
    ficha: { si: "Sí", confirmar: "Se confirma al cotizar según la altura libre del lugar", no: "No, solo exteriores" },
    tabla: { si: "Sí", confirmar: "Según altura libre (se confirma al cotizar)", no: "No" },
    chip:  { si: "Apto bajo techo", confirmar: "Bajo techo: según altura libre", no: "Para exterior" },
    frase: { si: "cabe en interiores", confirmar: "interior según altura libre", no: "para exterior" },
  }[forma];
  return i.indoor === "confirmar" ? t.confirmar : i.indoor ? t.si : t.no;
}

/** Ficha de specs lista para renderizar, en el mismo orden en todas las páginas. */
export function getSpecRows(i: Inflable) {
  return [
    { label: "Medidas",          value: i.size },
    { label: "Espacio libre",    value: i.spaceRequired },
    { label: "Altura libre",     value: i.heightClearance },
    { label: "Edades",           value: i.ages },
    { label: "Capacidad",        value: i.capacity },
    { label: "Instalación",      value: i.installTime },
    { label: "Apto interiores",  value: interiorTexto(i, "ficha") },
  ];
}
