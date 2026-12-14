"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Send, CheckCircle, Loader2 } from "lucide-react"
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_E164, whatsappUrl } from "@/lib/site-config"

type Status = "idle" | "sending" | "sent" | "error"

export function Contact() {
  const [status, setStatus] = useState<Status>("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus("sending")
    setErrorMessage("")

    const data = Object.fromEntries(new FormData(form).entries())

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || "No se pudo enviar el mensaje.")
      form.reset()
      setStatus("sent")
      setTimeout(() => setStatus("idle"), 6000)
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "No se pudo enviar el mensaje.")
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="bg-muted/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-1.5 text-sm font-bold text-brand-dark mb-6">
            <Mail className="h-4 w-4" />
            Ponte en contacto
          </div>
          
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4 text-balance">
            Contáctanos
          </h2>
          
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            ¿Listo para realizar un pedido o tienes consultas? Nuestro equipo está aquí para ayudarte a encontrar las soluciones adecuadas.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Envíanos un mensaje</CardTitle>
                <CardDescription>
                  Completa el formulario y nos pondremos en contacto contigo en un plazo máximo de 24 horas.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nombre completo</Label>
                      <Input id="name" name="name" placeholder="Tu nombre" autoComplete="name" minLength={2} maxLength={80} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Empresa</Label>
                      <Input id="company" name="company" placeholder="Tu empresa" autoComplete="organization" maxLength={120} />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Correo electrónico</Label>
                      <Input id="email" name="email" type="email" placeholder="tu@empresa.com" autoComplete="email" maxLength={120} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Teléfono</Label>
                      <Input id="phone" name="phone" type="tel" placeholder="+51 999 999 999" autoComplete="tel" maxLength={20} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Asunto</Label>
                    <Input id="subject" name="subject" placeholder="¿Cómo podemos ayudarte?" minLength={3} maxLength={120} required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mensaje</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Cuéntanos sobre tus necesidades..."
                      rows={4}
                      minLength={10}
                      maxLength={2000}
                      required
                    />
                  </div>

                  {/* Honeypot anti-bots: oculto para personas y lectores de pantalla */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="website">No completar</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  {status === "error" && (
                    <p role="alert" className="text-sm text-destructive">
                      {errorMessage} También puedes escribirnos por{" "}
                      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="underline">
                        WhatsApp
                      </a>
                      .
                    </p>
                  )}

                  <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "sending" || status === "sent"}>
                    {status === "sending" ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Enviando...
                      </>
                    ) : status === "sent" ? (
                      <>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        ¡Mensaje enviado!
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Enviar mensaje
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Dirección</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                       Sector Unión Bellavista, San Antonio de Chaclla  <br />
                      Lima, Peru
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-yellow/40">
                    <Phone className="h-5 w-5 text-brand-dark" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Teléfono</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      <a href={`tel:${PHONE_E164}`} className="hover:text-primary">{PHONE_DISPLAY}</a>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Correo electrónico</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-primary">{CONTACT_EMAIL}</a>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="pt-6">
                <h3 className="font-semibold">Horario de atención</h3>
                <div className="mt-2 space-y-1 text-sm text-primary-foreground/80">
                  <p>Lunes a viernes: 8:00 a. m. - 6:00 p. m.</p>
                  <p>Sábado: 9:00 a. m. - 1:00 p. m.</p>
                  <p>Domingo: Cerrado</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
