"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, FileText, MessageCircle } from "lucide-react"
import { whatsappUrl } from "@/lib/site-config"

// Rutas con "/" delante para que funcionen desde cualquier página.
const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/products", label: "Productos" },
  { href: "/products#fichas", label: "Fichas técnicas y SDS" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contacto" },
]

const ORDER_URL = whatsappUrl("Hola, quiero cotizar un pedido")

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(11,31,77,0.08)]">
      {/* Franja superior, como la de Sunnyside */}
      <div className="bg-brand-yellow text-brand-dark">
        <p className="mx-auto max-w-7xl px-4 py-1.5 text-center text-xs font-semibold uppercase tracking-wider lg:px-8">
          Fabricando solventes en el Perú desde 2002 · Certificación ISO 9001:2015
        </p>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="QUIMPRO, ir al inicio">
          <Image src="/logo.jpg" alt="QUIMPRO" width={64} height={64} className="h-14 w-auto rounded-md" priority />
        </Link>

        <div className="hidden lg:flex lg:items-center lg:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-1.5 text-sm font-semibold text-brand-dark/80 transition-colors hover:text-brand"
            >
              {link.href.includes("fichas") && <FileText className="h-4 w-4" aria-hidden="true" />}
              {link.label}
            </Link>
          ))}
        </div>

        <a
          href={ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark lg:inline-flex"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Cotizar pedido
        </a>

        <button
          type="button"
          className="rounded-md p-2 text-brand-dark lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
        >
          <span className="sr-only">{mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}</span>
          {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="border-t border-border lg:hidden">
          <div className="space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-lg px-3 py-2.5 text-base font-semibold text-brand-dark hover:bg-muted"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Cotizar pedido
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
