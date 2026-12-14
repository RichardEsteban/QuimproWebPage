import Link from "next/link"
import Image from "next/image"
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_E164, whatsappUrl } from "@/lib/site-config"
import { SEGMENTS } from "@/lib/catalog"

const companyLinks = [
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Catálogo de productos", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/#contact" },
]

const supportLinks = [
  { label: "Fichas técnicas", href: "/products#fichas" },
  { label: "Hojas de seguridad (SDS)", href: "/products#fichas" },
  { label: "Política del SIG (PDF)", href: "/POL-SIG-001 POLITICA SIG.pdf" },
  { label: "Alcance del SIG (PDF)", href: "/REG-GG-004 - ALCANCE DEL SIG (1).pdf" },
]

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image src="/logo.jpg" alt="QUIMPRO" width={96} height={96} className="h-20 w-auto rounded-lg" />
            <p className="mt-4 max-w-xs text-sm text-white/70">
              Fabricantes de thinners, diluyentes y alcoholes para la industria, el taller y la ferretería. Lima, Perú.
            </p>
            <p className="mt-3 inline-block rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold text-brand-dark">
              ISO 9001:2015
            </p>
          </div>

          <FooterColumn title="Empresa" links={companyLinks} />
          <FooterColumn
            title="Productos para"
            links={SEGMENTS.map((s) => ({ label: s.label, href: `/products?uso=${s.id}` }))}
          />

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-yellow">Atención</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  WhatsApp {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_E164}`} className="hover:text-white">
                  Llamar {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
            <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-brand-yellow">Documentos</h3>
            <ul className="mt-3 space-y-2">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/80 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/60">
          &copy; {new Date().getFullYear()} QUIMPRO · Química Proceres. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold uppercase tracking-wider text-brand-yellow">{title}</h3>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-sm text-white/80 hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
