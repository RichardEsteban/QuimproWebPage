// Datos de contacto en un solo lugar. Si cambia el número o el correo,
// se cambia aquí y se actualiza toda la web (encabezado, contacto, fichas,
// landings, blog y datos estructurados).
export const SITE_URL = "https://www.quimicaproceres.com"

// Número de WhatsApp en formato internacional, sin "+" ni espacios (51 = Perú).
export const WHATSAPP_NUMBER = "51920016148"
export const PHONE_DISPLAY = "+51 920 016 148"
export const PHONE_E164 = "+51920016148"
export const CONTACT_EMAIL = "quimpro@hotmail.com"

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
