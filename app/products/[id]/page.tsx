import React from "react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ProductImageCarousel } from "@/components/product-image-carousel"
import { getProductById, getProducts } from "@/lib/products-db"
import { productSegments, segmentLabel } from "@/lib/catalog"
import { whatsappUrl } from "@/lib/site-config"
import {
  Check,
  MessageCircle,
  ArrowLeft,
  ChevronRight,
  FileText,
  ShieldAlert,
  Sparkles,
  Zap,
  Factory,
  Layers,
  Droplets,
  Shield,
  Award,
} from "lucide-react"

const characteristicIcons: Record<string, React.ElementType> = {
  "Alta pureza": Sparkles,
  Ultrapura: Sparkles,
  "Secado rápido": Zap,
  "Evaporación rápida": Zap,
  "Acción rápida": Zap,
  "Uso industrial": Factory,
  "Calidad profesional": Factory,
  "Grado laboratorio": Factory,
  Compatibilidad: Layers,
  Compatible: Layers,
  "Poder solvente": Droplets,
  "Alto poder": Droplets,
  "Sin residuos": Shield,
  "Bajo residuo": Shield,
  Ecológico: Shield,
  Seguro: Shield,
  "Almacenamiento seguro": Shield,
  Concentrado: Layers,
  Versátil: Layers,
  "Bajo olor": Shield,
  "Protección UV": Shield,
  "Excelente flujo": Droplets,
  Refinado: Sparkles,
  Económico: Award,
  "Grado médico": Award,
  Desinfectante: Shield,
  "Calidad garantizada": Award,
  Consistente: Award,
  "Certificada en calidad": Award,
}

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((product) => ({
    id: product.id,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    return {
      title: "Producto no encontrado | QUIMPRO",
    }
  }

  return {
    title: `${product.name} | QUIMPRO`,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.id}` },
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    notFound()
  }

  // Guion que no corta línea: evita "NFSC-" / "100" en los títulos
  const displayName = product.name.replace(/-/g, "\u2011")
  const quoteUrl = whatsappUrl(`Hola, quiero cotizar ${product.name}`)

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      {/* Product JSON-LD for rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            image: (product.images || []).map((p) => encodeURI(`https://www.quimicaproceres.com${p}`)),
            description: product.shortDescription,
            sku: product.id,
            brand: {
              "@type": "Brand",
              name: "QUIMPRO",
            },
            url: `https://www.quimicaproceres.com/products/${product.id}`,
            category: product.category,
          }),
        }}
      />

      <main className="flex-1">
        {/* Ficha principal */}
        <section className="pb-14 pt-6 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <nav aria-label="Ruta" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-brand">
                Inicio
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              <Link href="/products" className="hover:text-brand">
                Productos
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              <span className="font-semibold text-brand-dark">{product.name}</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
              <ProductImageCarousel images={product.images} productName={product.name} />

              <div className="flex flex-col gap-6">
                <div>
                  <div className="flex flex-wrap gap-1.5">
                    {productSegments(product).map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand"
                      >
                        {segmentLabel(s)}
                      </span>
                    ))}
                  </div>
                  <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-dark sm:text-5xl">{displayName}</h1>
                  <p className="mt-4 text-lg leading-relaxed text-brand-dark/75">{product.shortDescription}</p>
                </div>

                {/* Highlights */}
                <ul className="space-y-2.5">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-3 font-medium text-brand-dark">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-dark">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>

                {/* Presentaciones */}
                <div className="rounded-2xl bg-[#f3f5f9] p-5">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-brand">Presentaciones disponibles</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.presentations.map((presentation) => (
                      <span
                        key={presentation}
                        className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-dark ring-1 ring-border"
                      >
                        {presentation}
                      </span>
                    ))}
                  </div>
                </div>

                {/* WhatsApp: acción principal */}
                <a
                  href={quoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-4 text-lg font-bold text-white shadow-lg shadow-whatsapp/30 transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-6 w-6" aria-hidden="true" />
                  Cotizar por WhatsApp
                </a>

                {/* Documentos */}
                {(product.fichaTecnicaUrl || product.hojaSeguridad) && (
                  <div className="grid grid-cols-2 gap-2">
                    {product.fichaTecnicaUrl && (
                      <a
                        href={encodeURI(product.fichaTecnicaUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl border border-border px-3 py-3 text-sm font-bold text-brand-dark transition-colors hover:border-brand hover:text-brand"
                      >
                        <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
                        Ficha técnica
                      </a>
                    )}
                    {product.hojaSeguridad && (
                      <a
                        href={encodeURI(product.hojaSeguridad)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl border border-border px-3 py-3 text-sm font-bold text-brand-dark transition-colors hover:border-brand hover:text-brand"
                      >
                        <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
                        Hoja de seguridad
                      </a>
                    )}
                  </div>
                )}

                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 self-start text-sm font-bold text-brand hover:underline"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Volver a productos
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Modo de uso */}
        {product.usageSteps.length > 0 && (
          <section className="bg-[#f3f5f9] py-16">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-brand">Modo de uso</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                  ¿Cómo usar {displayName}?
                </h2>
                <ol className="mt-8 space-y-5">
                  {product.usageSteps.map((step, index) => (
                    <li key={step} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
                        {index + 1}
                      </span>
                      <span className="pt-1.5 leading-relaxed text-brand-dark/80">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white">
                <Image
                  src={product.images[1] || product.images[0] || "/placeholder.svg"}
                  alt={`Aplicación de ${product.name}`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain p-6"
                />
              </div>
            </div>
          </section>
        )}

        {/* Características */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <p className="text-center text-sm font-bold uppercase tracking-widest text-brand">Características</p>
            <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              Características completas
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {product.characteristics.map((characteristic) => {
                const IconComponent = characteristicIcons[characteristic.title] || Sparkles
                return (
                  <div key={characteristic.title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-border">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-yellow text-brand-dark">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-bold text-brand-dark">{characteristic.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{characteristic.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Especificaciones técnicas */}
        {product.technicalSpecs.length > 0 && (
          <section className="bg-[#f3f5f9] py-16">
            <div className="mx-auto max-w-4xl px-4 lg:px-8">
              <p className="text-center text-sm font-bold uppercase tracking-widest text-brand">Ficha técnica</p>
              <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                Especificaciones técnicas
              </h2>
              <p className="mt-3 text-center text-brand-dark/70">Propiedades físicas según la ficha técnica de {product.name}</p>
              <div className="mt-8 overflow-hidden rounded-2xl bg-white ring-1 ring-border">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-border">
                    {product.technicalSpecs.map((spec) => (
                      <tr key={spec.label} className="even:bg-[#f8f9fc]">
                        <th scope="row" className="w-1/2 px-6 py-3.5 text-left font-medium text-muted-foreground sm:w-2/5">
                          {spec.label}
                        </th>
                        <td className="px-6 py-3.5 font-semibold text-brand-dark">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Descripción */}
        <section className="py-16">
          <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
            <p className="text-sm font-bold uppercase tracking-widest text-brand">Descripción</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">Descripción del producto</h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-dark/75">{product.fullDescription}</p>
          </div>
        </section>

        {/* Cierre comercial */}
        <section className="bg-brand py-14 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight">¿Interesado en {displayName}?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-white/80">
              Escríbenos y te enviamos precio y disponibilidad de la presentación que necesitas.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={quoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 font-bold text-white shadow-lg"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Cotizar por WhatsApp
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-full border-2 border-white/40 px-7 py-3 font-bold hover:bg-white/10"
              >
                Contáctanos
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
