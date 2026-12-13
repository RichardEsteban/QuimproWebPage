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

        {/* Composición de envases sobre el azul de la etiqueta */}
        <div className="relative mx-auto aspect-[5/4] w-full max-w-xl">
          <div className="absolute inset-0 rounded-[2rem] bg-brand" />
          <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-brand-yellow" aria-hidden="true" />
          <div className="absolute bottom-[8%] left-[6%] w-[36%] rotate-[-6deg] rounded-2xl bg-white p-3 shadow-xl">
            <Image src="/products/ThinnerNFSC200-1.jpeg" alt="Thinner Acrílico Automotriz NFSC-200" width={400} height={400} className="h-auto w-full" />
          </div>
          <div className="absolute bottom-[4%] left-[30%] z-10 w-[44%] rounded-2xl bg-white p-3 shadow-2xl">
            <Image src="/products/ThinnerNFSC100-1.jpeg" alt="Thinner Acrílico NFSC-100" width={500} height={500} priority className="h-auto w-full" />
          </div>
          <div className="absolute bottom-[10%] right-[5%] w-[32%] rotate-[6deg] rounded-2xl bg-white p-3 shadow-xl">
            <Image src="/products/ThinnerAguarraz1.jpeg" alt="Aguarrás Mineral" width={400} height={400} className="h-auto w-full" />
          </div>
          <div className="absolute left-6 top-6 rounded-xl bg-white/95 px-4 py-2 text-brand-dark shadow">
            <p className="text-3xl font-bold leading-none">+20</p>
            <p className="text-xs font-semibold uppercase tracking-wide">años fabricando</p>
          </div>
        </div>
      </div>
    </section>
  )
}
