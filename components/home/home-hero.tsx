import Link from "next/link"
import Image from "next/image"
import { ArrowRight, MessageCircle } from "lucide-react"
import { whatsappUrl } from "@/lib/site-config"

export function HomeHero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#f3f5f9]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:py-20">
        <div>
          <h1 className="text-5xl font-bold leading-[1.02] tracking-tight text-brand-dark sm:text-6xl lg:text-7xl">
            Solventes que
            <br />
            rinden en
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">cada trabajo</span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-4 bg-brand-yellow sm:h-5" aria-hidden="true" />
            </span>
          </h1>

          <p className="mt-6 inline-block bg-brand-dark px-4 py-2 text-sm font-bold uppercase tracking-wide text-white">
            Thinners, diluyentes, aguarrás y alcoholes
          </p>

          <p className="mt-5 max-w-lg text-lg leading-relaxed text-brand-dark/75">
            Fabricamos en Lima desde 2002 para la industria, el taller automotriz y la ferretería. Del litro al cilindro de 55
            galones, con ficha técnica y hoja de seguridad.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-bold text-white transition-colors hover:bg-brand-dark"
            >
              Ver productos
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <a
              href={whatsappUrl("Hola, quiero cotizar un pedido")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-dark px-7 py-3 font-bold text-brand-dark transition-colors hover:bg-brand-dark hover:text-white"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Cotizar por WhatsApp
            </a>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}

/* Producto estrella: el envase recortado en grande, con sus atributos señalados */
const CALLOUTS = [
  { text: "Reforzado", sub: "Alto poder de dilución", pos: "left-0 top-[18%]" },
  { text: "Acabado brillante", sub: "Evaporación controlada", pos: "right-0 top-[40%]" },
  { text: "Del litro al cilindro", sub: "0.45 L a 55 galones", pos: "left-0 bottom-[16%]" },
]

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-xl">
      <div className="absolute inset-[6%] rounded-full bg-brand-yellow" aria-hidden="true" />
      <div className="absolute inset-[16%] rounded-full border-[3px] border-dashed border-brand/30" aria-hidden="true" />
      <Image
        src="/products/recortes/nfsc100.webp"
        alt="Thinner Acrílico NFSC-100"
        width={404}
        height={900}
        priority
        className="absolute left-1/2 top-[4%] h-auto w-[44%] -translate-x-1/2 drop-shadow-[0_24px_24px_rgba(11,31,77,0.35)]"
      />
      {CALLOUTS.map((c) => (
        <div key={c.text} className={`absolute ${c.pos} max-w-[46%] rounded-xl bg-white px-3 py-2 shadow-lg sm:px-4 sm:py-2.5`}>
          <p className="text-xs font-bold text-brand-dark sm:text-sm">{c.text}</p>
          <p className="text-[11px] text-muted-foreground sm:text-xs">{c.sub}</p>
        </div>
      ))}
      <span className="absolute bottom-[2%] right-[4%] rounded-full bg-brand px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-white sm:px-4 sm:py-2 sm:text-xs">
        Thinner Acrílico NFSC-100
      </span>
    </div>
  )
}
