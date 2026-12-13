import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Award, Factory, FileText, Truck, MessageCircle, Download } from "lucide-react"
import type { Product } from "@/lib/products-db"
import { SEGMENTS } from "@/lib/catalog"
import { whatsappUrl } from "@/lib/site-config"
import { ProductCard } from "@/components/catalog/product-card"

/* Franja de confianza: datos verificables de la empresa */
const TRUST = [
  { icon: Award, title: "ISO 9001:2015", text: "Sistema de gestión certificado" },
  { icon: Factory, title: "Desde 2002", text: "Fabricación propia en Lima" },
  { icon: FileText, title: "Ficha técnica y SDS", text: "Para cada producto" },
  { icon: Truck, title: "Del litro al cilindro", text: "Botella, galonera, bidón y cilindro" },
]

export function TrustStrip() {
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 lg:grid-cols-4 lg:px-8">
        {TRUST.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-3">
            <Icon className="mt-0.5 h-7 w-7 shrink-0 text-brand-yellow" aria-hidden="true" />
            <div>
              <p className="font-bold leading-tight">{title}</p>
              <p className="text-sm text-white/75">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* Entrada por tipo de cliente */
export function SegmentPicker() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Encuentra tu producto" title="¿Para qué lo necesitas?" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SEGMENTS.map((s, i) => (
            <Link
              key={s.id}
              href={`/products?uso=${s.id}`}
              className={`group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-2xl p-6 ${
                i === 0 ? "bg-brand text-white" : i === 1 ? "bg-brand-dark text-white" : "bg-brand-yellow text-brand-dark"
              }`}
            >
              <div className="absolute -right-6 -top-4 w-44 rotate-6 rounded-xl bg-white p-2 shadow-lg transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105">
                <Image src={s.image} alt="" width={240} height={240} className="h-auto w-full" />
              </div>
              <h3 className="relative max-w-[60%] text-2xl font-bold leading-tight">{s.label}</h3>
              <p className="relative mt-2 max-w-[60%] text-sm opacity-80">{s.description}</p>
              <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-bold">
                Ver productos
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Más vendidos, como la sección "Our brands" de Sunnyside */
export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="bg-[#f3f5f9] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle eyebrow="Lo que más se pide" title="Productos más vendidos" align="left" />
          <Link href="/products" className="inline-flex items-center gap-1.5 font-bold text-brand hover:underline">
            Ver todo el catálogo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* Presentaciones disponibles */
const PRESENTATIONS = [
  { name: "Botella", size: "0.45 y 0.9 L", h: "h-16" },
  { name: "Galonera", size: "2.5 a 3 L", h: "h-24" },
  { name: "Bidón", size: "5 galones", h: "h-32" },
  { name: "Cilindro", size: "55 galones", h: "h-44" },
]

export function PresentationsBand() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionTitle eyebrow="Presentaciones" title="Del litro al cilindro" align="left" />
          <p className="mt-4 max-w-md text-lg text-brand-dark/75">
            Atendemos desde la ferretería del barrio hasta la planta industrial. Pide la presentación que necesitas y te
            cotizamos el mismo día.
          </p>
          <a
            href={whatsappUrl("Hola, quiero cotizar por volumen")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-3 font-bold text-brand-dark transition-colors hover:bg-[#f0c800]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Cotizar por volumen
          </a>
        </div>
        <div className="flex items-end justify-between gap-3 rounded-2xl bg-[#f3f5f9] px-6 pb-6 pt-10 sm:px-10">
          {PRESENTATIONS.map((p) => (
            <div key={p.name} className="flex flex-1 flex-col items-center text-center">
              <div className={`${p.h} w-full max-w-20 rounded-t-lg rounded-b-sm bg-brand`}>
                <div className="mx-auto mt-[30%] h-1/3 w-4/5 rounded-sm bg-brand-yellow" />
              </div>
              <p className="mt-3 font-bold text-brand-dark">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.size}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Nosotros, versión corta, con los documentos del SIG */
export function AboutBand() {
  return (
    <section id="nosotros" className="bg-brand-dark py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-yellow">Sobre QUIMPRO</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Química Proceres: más de 20 años fabricando solventes en el Perú</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">
            Desde 2002 fabricamos, comercializamos y distribuimos solventes químicos para los sectores industrial, automotriz y
            comercial. Trabajamos bajo un sistema de gestión certificado ISO 9001:2015 y damos soporte técnico directo a
            nuestros clientes.
          </p>
        </div>
        <div className="grid content-center gap-3">
          {[
            { label: "Política del Sistema Integrado de Gestión", href: "/POL-SIG-001 POLITICA SIG.pdf" },
            { label: "Alcance del Sistema Integrado de Gestión", href: "/REG-GG-004 - ALCANCE DEL SIG (1).pdf" },
          ].map((doc) => (
            <a
              key={doc.href}
              href={doc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-4 transition-colors hover:bg-white/10"
            >
              <FileText className="h-6 w-6 shrink-0 text-brand-yellow" aria-hidden="true" />
              <span className="flex-1 font-semibold">{doc.label}</span>
              <Download className="h-5 w-5 text-white/60" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  align = "center",
}: {
  eyebrow: string
  title: string
  align?: "center" | "left"
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p className="text-sm font-bold uppercase tracking-widest text-brand">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">{title}</h2>
    </div>
  )
}
