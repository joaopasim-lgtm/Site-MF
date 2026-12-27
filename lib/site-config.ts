export const SITE_CONFIG = {
  brandName: "Marcia Festas",
  tagline: "Decoração de Festas & Eventos",
  city: "Cruzeiro do Sul - PR",
  phoneDisplay: "(44) 99837-0370",
  phoneHref: "tel:+5544998370370",
  whatsappNumber: "5544998370370",
  whatsappShortUrl: "https://wa.me/message/PMRDDJUDGBXTJ1",
  email: "marciafestascruzeirodosul@hotmail.com",
  emailHref: "mailto:marciafestascruzeirodosul@hotmail.com",
  addressLine1: "Rua Alipio Gomes de Azevedo, 413",
  addressLine2: "Cruzeiro do Sul - PR",
  mapsUrl: "https://maps.app.goo.gl/SfWujGpHitSBiddJ8",
  hours: "Segunda a Sexta, das 9h às 18h",
  instagramUrl: "https://www.instagram.com/marcia.festas.decor/",
  instagramHandle: "@marcia.festas.decor",
  facebookUrl: "https://www.facebook.com/marciafestascruzeirodosul",
  facebookLabel: "Marcia Festas",
} as const

export function buildWhatsAppMessageUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
