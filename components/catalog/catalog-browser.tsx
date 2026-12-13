"use client"

import { useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, X } from "lucide-react"
import type { Product } from "@/lib/products-db"
import { SEGMENTS, productSegments, type SegmentId } from "@/lib/catalog"
import { ProductCard } from "./product-card"

function normalize(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
}

export function CatalogBrowser({ products }: { products: Product[] }) {
  const router = useRouter()
  const params = useSearchParams()
  const uso = params.get("uso")
  const segment: SegmentId | null = SEGMENTS.some((s) => s.id === uso) ? (uso as SegmentId) : null
  const [query, setQuery] = useState("")

  const visible = useMemo(() => {
    const q = normalize(query.trim())
    return products.filter((p) => {
      if (segment && !productSegments(p).includes(segment)) return false
      if (!q) return true
      return normalize(`${p.name} ${p.shortDescription} ${p.features.join(" ")}`).includes(q)
    })
  }, [products, segment, query])

  function selectSegment(id: SegmentId | null) {
    router.replace(id ? `/products?uso=${id}` : "/products", { scroll: false })
  }

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-bold transition-colors ${
      active ? "bg-brand text-white" : "bg-white text-brand-dark ring-1 ring-border hover:ring-brand"
    }`

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo de cliente">
          <button type="button" className={chip(segment === null)} onClick={() => selectSegment(null)} aria-pressed={segment === null}>
            Todos
          </button>
          {SEGMENTS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={chip(segment === s.id)}
              onClick={() => selectSegment(s.id)}
              aria-pressed={segment === s.id}
            >
              {s.label}
            </button>
          ))}
        </div>

        <label className="relative block w-full lg:w-80">
          <span className="sr-only">Buscar producto</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar: thinner, alcohol, epóxico…"
            className="w-full rounded-full border border-border bg-white py-2.5 pl-11 pr-4 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {visible.length} {visible.length === 1 ? "producto" : "productos"}
      </p>

      {visible.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} showPresentations />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-border bg-white p-10 text-center">
          <p className="font-semibold text-brand-dark">No encontramos productos con esa búsqueda.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("")
              selectSegment(null)
            }}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  )
}
