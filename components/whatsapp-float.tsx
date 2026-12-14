import { MessageCircle } from "lucide-react"
import { whatsappUrl } from "@/lib/site-config"

/** Botón flotante de WhatsApp, siempre visible (sobre todo en el móvil). */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl("Hola, quiero información sobre sus productos")}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 font-bold text-white shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden sm:inline">Escríbenos</span>
      <span className="sr-only sm:hidden">Escríbenos por WhatsApp</span>
    </a>
  )
}
