"use client"

import { useRef, useState } from "react"
import { Clock, ExternalLink, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import {
  SITE_CONFIG,
  buildMailtoUrl,
  buildWhatsAppMessageUrl,
} from "@/lib/site-config"

const EVENT_TYPES = [
  { value: "Festa Infantil", label: "Festa Infantil" },
  { value: "Aniversário", label: "Aniversário" },
  { value: "Casamento", label: "Casamento" },
  { value: "Formatura", label: "Formatura" },
  { value: "Outro", label: "Outro evento" },
] as const

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    message: "",
  })
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const buildFormattedMessage = () => {
    return [
      `Olá, ${SITE_CONFIG.brandName}! Gostaria de solicitar um orçamento.`,
      "",
      `Nome: ${formData.name.trim()}`,
      `Telefone: ${formData.phone.trim()}`,
      formData.email.trim() ? `E-mail: ${formData.email.trim()}` : null,
      `Tipo de evento: ${formData.eventType}`,
      "",
      "Detalhes do evento:",
      formData.message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join("\n")
  }

  const handleWhatsAppSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formRef.current?.reportValidity()) return

    const url = buildWhatsAppMessageUrl(buildFormattedMessage())
    window.open(url, "_blank", "noopener,noreferrer")
    setStatus({
      type: "success",
      message: "Abrimos o WhatsApp com os dados do seu orçamento prontos para envio.",
    })
  }

  const handleEmailSubmit = () => {
    if (!formRef.current?.reportValidity()) return

    const subject = `Solicitação de orçamento - ${formData.eventType} (${formData.name.trim()})`
    const mailtoUrl = buildMailtoUrl(subject, buildFormattedMessage())
    window.location.href = mailtoUrl
    setStatus({
      type: "success",
      message: "Seu aplicativo de e-mail foi aberto com as informações preenchidas.",
    })
  }

  return (
    <section id="contato" className="py-12 sm:py-16 lg:py-24 bg-secondary border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p className="text-xs sm:text-sm font-medium text-primary mb-1.5 sm:mb-2">Contato</p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground mb-2 sm:mb-3 text-balance">
            Peça seu orçamento
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Fale direto pelo WhatsApp, telefone ou e-mail, ou preencha o formulário abaixo para
            enviar os detalhes da sua festa.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Canais diretos de contato */}
          <div className="lg:col-span-5 min-w-0 space-y-4">
            <Button size="lg" asChild className="w-full">
              <a
                href={SITE_CONFIG.whatsappShortUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Conversar no WhatsApp
              </a>
            </Button>

            <div className="bg-card rounded-xl border border-border divide-y divide-border overflow-hidden">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-start gap-3.5 p-4 hover:bg-secondary/60 transition-colors"
              >
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">Telefone</p>
                  <p className="text-sm text-muted-foreground">{SITE_CONFIG.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.emailHref}
                className="flex items-start gap-3.5 p-4 hover:bg-secondary/60 transition-colors"
              >
                <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">E-mail</p>
                  <p className="text-sm text-muted-foreground break-all">{SITE_CONFIG.email}</p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 p-4 hover:bg-secondary/60 transition-colors"
              >
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground inline-flex items-center gap-1.5">
                    Endereço
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {SITE_CONFIG.addressLine1}
                    <br />
                    {SITE_CONFIG.addressLine2}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-4">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">Horário de atendimento</p>
                  <p className="text-sm text-muted-foreground">{SITE_CONFIG.hours}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <Button variant="outline" asChild className="w-full">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="w-4 h-4 text-primary" aria-hidden="true" />
                  Instagram
                </a>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="w-4 h-4 text-primary" aria-hidden="true" />
                  Facebook
                </a>
              </Button>
            </div>
          </div>

          {/* Formulário simples de orçamento */}
          <div className="lg:col-span-7 min-w-0">
            <form
              ref={formRef}
              onSubmit={handleWhatsAppSubmit}
              aria-labelledby="form-orcamento-titulo"
              className="bg-card rounded-xl p-6 sm:p-8 border border-border space-y-5"
            >
              <div>
                <h3
                  id="form-orcamento-titulo"
                  className="font-serif text-xl sm:text-2xl font-semibold text-foreground"
                >
                  Envie os detalhes do seu evento
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Preencha abaixo e escolha enviar direto pelo WhatsApp ou por e-mail.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-sm font-medium text-foreground">
                    Nome completo <span aria-hidden="true" className="text-primary">*</span>
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Seu nome"
                    className="h-11 text-base bg-background"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground">
                    Telefone / WhatsApp <span aria-hidden="true" className="text-primary">*</span>
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="next"
                    placeholder="(44) 99999-9999"
                    className="h-11 text-base bg-background"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-sm font-medium text-foreground">
                    E-mail <span className="text-muted-foreground font-normal">(opcional)</span>
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="seu@email.com"
                    className="h-11 text-base bg-background"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="eventType" className="block text-sm font-medium text-foreground">
                    Tipo de evento <span aria-hidden="true" className="text-primary">*</span>
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    className="w-full h-11 px-3 rounded-md border border-input bg-background text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    required
                  >
                    <option value="">Selecione...</option>
                    {EVENT_TYPES.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-sm font-medium text-foreground">
                  Mensagem <span aria-hidden="true" className="text-primary">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-3 py-2.5 rounded-md border border-input bg-background text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-y"
                  placeholder="Conte a data prevista, o tema ou o que você imagina para a festa..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              {status && (
                <p
                  className={`text-sm font-medium ${
                    status.type === "success" ? "text-emerald-700" : "text-destructive"
                  }`}
                  role="status"
                >
                  {status.message}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Button type="submit" size="lg" className="w-full sm:w-auto sm:flex-1">
                  <WhatsAppIcon className="w-4 h-4" />
                  Enviar pelo WhatsApp
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={handleEmailSubmit}
                  className="sm:w-auto"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Enviar por E-mail
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
