import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { ChevronRight, FileText, ShieldAlert, MessageCircle } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { CatalogBrowser } from "@/components/catalog/catalog-browser"
import { getProducts } from "@/lib/products-db"
import { whatsappUrl } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Catálogo de productos | QUIMPRO",
  description:
    "Thinners acrílicos, diluyente epóxico, aguarrás, alcohol industrial e isopropílico. Fichas técnicas y hojas de seguridad descargables.",
  alternates: { canonical: "/products" },
}

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <main className="min-h-screen bg-[#f3f5f9]">
      <Header />

      {/* Cabecera de la página */}
      <section className="bg-brand text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
          <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-white/70">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-white">Productos</span>
          </nav>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Catálogo de productos</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">
            Thinners, diluyentes, aguarrás y alcoholes fabricados en Lima. Filtra por tipo de cliente o busca por nombre.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
        <Suspense fallback={null}>
          <CatalogBrowser products={products} />
        </Suspense>
      </section>

      {/* Fichas técnicas y hojas de seguridad */}
      <section id="fichas" className="scroll-mt-32 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">Documentación</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">Fichas técnicas y hojas de seguridad</h2>
          <p className="mt-3 max-w-2xl text-brand-dark/75">Descarga la información de cada producto en PDF.</p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-dark text-white">
                <tr>
                  <th scope="col" className="px-5 py-3 font-bold">Producto</th>
                  <th scope="col" className="hidden px-5 py-3 font-bold md:table-cell">Presentaciones</th>
                  <th scope="col" className="px-5 py-3 font-bold">Documentos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {products.map((p) => (
                  <tr key={p.id} className="bg-white even:bg-[#f8f9fc]">
                    <td className="px-5 py-4 font-semibold text-brand-dark">
                      <Link href={`/products/${p.id}`} className="hover:text-brand">
                        {p.name}
                      </Link>
                    </td>
                    <td className="hidden px-5 py-4 text-muted-foreground md:table-cell">{p.presentations.join(" · ")}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2 lg:flex-nowrap">
                        {p.fichaTecnicaUrl && (
                          <a
                            href={encodeURI(p.fichaTecnicaUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand/10 px-3 py-1.5 font-bold text-brand hover:bg-brand hover:text-white"
                          >
                            <FileText className="h-4 w-4" aria-hidden="true" />
                            Ficha técnica
                          </a>
                        )}
                        {p.hojaSeguridad && (
                          <a
                            href={encodeURI(p.hojaSeguridad)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-yellow/40 px-3 py-1.5 font-bold text-brand-dark hover:bg-brand-yellow"
                          >
                            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                            Hoja de seguridad
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Cierre comercial */}
      <section className="bg-brand-yellow">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-brand-dark sm:text-3xl">¿Compras por volumen o necesitas una formulación especial?</h2>
            <p className="mt-2 text-brand-dark/80">Te respondemos por WhatsApp con precio y disponibilidad.</p>
          </div>
          <a
            href={whatsappUrl("Hola, quiero cotizar por volumen")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-dark px-7 py-3.5 font-bold text-white hover:bg-brand"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Hablar con un asesor
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
