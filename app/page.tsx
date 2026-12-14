import { Header } from "@/components/header"
import { HomeHero } from "@/components/home/home-hero"
import { TrustStrip, SegmentPicker, FeaturedProducts, PresentationsBand, AboutBand } from "@/components/home/home-sections"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { getProducts } from "@/lib/products-db"
import { FEATURED_IDS } from "@/lib/catalog"

export default async function Home() {
  const products = await getProducts()
  const featured = FEATURED_IDS.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined)

  return (
    <main className="min-h-screen">
      <Header />
      <HomeHero />
      <TrustStrip />
      <SegmentPicker />
      <FeaturedProducts products={featured} />
      <PresentationsBand />
      <AboutBand />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
