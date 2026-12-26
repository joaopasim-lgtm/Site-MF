import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { GALLERY_FOLDERS } from "@/lib/galleries"
import { SITE_CONFIG } from "@/lib/site-config"

export function HeroSection() {
  return (
    <section className="py-10 sm:py-14 lg:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <p className="text-xs sm:text-sm font-medium text-primary tracking-wide">
              {SITE_CONFIG.tagline} · {SITE_CONFIG.city}
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-[1.15] tracking-tight text-balance">
              Transformamos sonhos em celebrações inesquecíveis
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty max-w-xl">
              Decoração personalizada para festas infantis, aniversários, casamentos e formaturas.
              Cada detalhe preparado com carinho para o seu evento.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link href="#pastas">
                  Ver Pastas de Fotos
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                <a
                  href={SITE_CONFIG.whatsappShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="w-4 h-4 text-primary" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* No celular as pastas de fotos ja aparecem logo abaixo, evitando fotos repetidas */}
          <div className="hidden lg:block lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {GALLERY_FOLDERS.map((folder, index) => (
                <Link
                  key={folder.id}
                  href={folder.href}
                  className="group flex flex-col rounded-xl overflow-hidden bg-card border border-border hover:border-primary/40 transition-colors"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                      src={folder.cover.src}
                      alt={folder.cover.alt}
                      fill
                      priority={index === 0}
                      fetchPriority={index === 0 ? "high" : undefined}
                      sizes="25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-3 py-2.5 border-t border-border bg-card">
                    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {folder.title}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
