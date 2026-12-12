import nodemailer from "nodemailer"
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

// Validación estricta: tipos, longitudes y formato de correo. El campo
// "website" es un honeypot oculto en el formulario: un humano lo deja vacío.
const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(120),
  company: z.string().trim().max(120).optional().default(""),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[0-9+()\s-]*$/)
    .optional()
    .default(""),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(2000),
  website: z.string().max(500).optional(),
})

const MAX_BODY_BYTES = 10_000

// Límite simple por IP: 5 envíos cada 10 minutos. Vive en la memoria de cada
// instancia serverless, así que frena abusos básicos; para un límite global
// usar Vercel KV / Upstash.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key)
    }
  }
  return recent.length > MAX_PER_WINDOW
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)
}

// Sin saltos de línea: evita inyectar cabeceras en el asunto del correo.
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ")
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Has enviado varios mensajes seguidos. Intenta de nuevo en unos minutos." },
      { status: 429 },
    )
  }

  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "El mensaje es demasiado largo." }, { status: 413 })
  }

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Revisa los campos: nombre, correo válido, asunto y un mensaje de al menos 10 caracteres." },
      { status: 400 },
    )
  }

  const { name, email, company, phone, subject, message, website } = parsed.data

  // Honeypot lleno: es un bot. Respondemos OK para no darle pistas.
  if (website) {
    return NextResponse.json({ success: true }, { status: 200 })
  }

  if (!process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
    console.error("SMTP_EMAIL / SMTP_PASSWORD no configurados")
    return NextResponse.json({ error: "El envío no está disponible ahora mismo." }, { status: 503 })
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.office365.com",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  })

  const e = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    company: escapeHtml(company || "No especificado"),
    phone: escapeHtml(phone || "No especificado"),
    subject: escapeHtml(subject),
    message: escapeHtml(message).replace(/\n/g, "<br>"),
  }

  try {
    // Correo para la empresa, con todos los datos (escapados).
    await transporter.sendMail({
      from: process.env.SMTP_EMAIL,
      to: process.env.SMTP_EMAIL,
      replyTo: email,
      subject: `Nuevo mensaje de contacto: ${singleLine(subject)}`,
      html: `
        <h2>Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${e.name}</p>
        <p><strong>Email:</strong> ${e.email}</p>
        <p><strong>Empresa:</strong> ${e.company}</p>
        <p><strong>Teléfono:</strong> ${e.phone}</p>
        <p><strong>Asunto:</strong> ${e.subject}</p>
        <h3>Mensaje:</h3>
        <p>${e.message}</p>
      `,
    })

    // Acuse para el cliente con texto fijo: no repite lo que escribió, para
    // que nadie pueda usar este formulario para mandar contenido propio a
    // terceros desde la cuenta de la empresa.
    await transporter.sendMail({
      from: process.env.SMTP_EMAIL,
      to: email,
      subject: "Hemos recibido tu mensaje - QUIMPRO",
      html: `
        <h2>¡Gracias por contactarnos!</h2>
        <p>Hemos recibido tu mensaje y te responderemos en un plazo máximo de 24 horas hábiles.</p>
        <p>Si no enviaste este mensaje, puedes ignorar este correo.</p>
        <p>Saludos,<br>Equipo QUIMPRO</p>
      `,
    })

    return NextResponse.json({ success: true, message: "Mensaje enviado correctamente" }, { status: 200 })
  } catch (error) {
    console.error("Error al enviar email:", error)
    return NextResponse.json(
      { error: "Error al enviar el mensaje. Por favor intenta de nuevo." },
      { status: 500 },
    )
  }
}
