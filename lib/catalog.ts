import type { Product } from "./products-db"

/** Tipos de cliente con los que se navega el catálogo. */
export const SEGMENTS = [
  {
    id: "industria",
    label: "Industria",
    description: "Fábricas, metalmecánica y mantenimiento de planta.",
    image: "/products/Diluyente Epoxico-1.jpeg",
  },
  {
    id: "automotriz",
    label: "Taller automotriz",
    description: "Repintado, preparación y limpieza de pistolas.",
    image: "/products/ThinnerNFSC200-1.jpeg",
  },
  {
    id: "hogar",
    label: "Ferretería y hogar",
    description: "Pintura, madera, limpieza y desinfección.",
    image: "/products/ThinnerAguarraz1.jpeg",
  },
] as const

export type SegmentId = (typeof SEGMENTS)[number]["id"]

const SEGMENTS_BY_PRODUCT: Record<string, SegmentId[]> = {
  "thinner-acrilico": ["industria", "automotriz"],
  "thinner-acrilico-200": ["automotriz"],
  "aguarras-mineral": ["hogar", "industria"],
  "diluyente-epoxico": ["industria"],
  "alcohol-industrial": ["industria", "hogar"],
  "thinner-standard": ["industria", "hogar"],
  "preservante-madera": ["hogar"],
  "alcohol-isopropilico-70": ["hogar"],
  "isopropyl-alcohol-99": ["industria", "hogar"],
}

const SEGMENTS_BY_CATEGORY: Record<string, SegmentId[]> = {
  Industrial: ["industria"],
  Automotive: ["automotriz"],
  Commercial: ["hogar"],
}

export function productSegments(product: Pick<Product, "id" | "category">): SegmentId[] {
  return SEGMENTS_BY_PRODUCT[product.id] ?? SEGMENTS_BY_CATEGORY[product.category] ?? ["industria"]
}

export function segmentLabel(id: SegmentId): string {
  return SEGMENTS.find((s) => s.id === id)?.label ?? id
}

/** Productos destacados en la portada, en este orden. */
export const FEATURED_IDS = [
  "thinner-acrilico",
  "thinner-acrilico-200",
  "aguarras-mineral",
  "isopropyl-alcohol-99",
]
