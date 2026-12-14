import Link from "next/link"
import Image from "next/image"
import { ArrowRight, MessageCircle } from "lucide-react"
import type { Product } from "@/lib/products-db"
import { productSegments, segmentLabel } from "@/lib/catalog"
import { whatsappUrl } from "@/lib/site-config"

type ProductCardProps = {
  product: Product
  /** Muestra las presentaciones disponibles (catálogo). */
  showPresentations?: boolean
}

export function ProductCard({ product, showPresentations = false }: ProductCardProps) {
  const segments = productSegments(product)

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-shadow hover:shadow-[0_12px_32px_-12px_rgba(11,31,77,0.25)]">
      <Link href={`/products/${product.id}`} className="relative block aspect-square overflow-hidden bg-[#f3f5f9]">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-4 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {segments.map((s) => (
            <span key={s} className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-brand">
              {segmentLabel(s)}
            </span>
          ))}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-bold leading-tight text-brand-dark">
          <Link href={`/products/${product.id}`} className="hover:text-brand">
            {product.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{product.shortDescription}</p>

        {showPresentations && product.presentations.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {product.presentations.map((p) => (
              <span key={p} className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-brand-dark/80">
                {p}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-2">
          <Link
            href={`/products/${product.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-brand px-4 py-2 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
          >
            Ver producto
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappUrl(`Hola, quiero cotizar ${product.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Cotizar ${product.name} por WhatsApp`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
