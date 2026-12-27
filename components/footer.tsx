import Image from "next/image"
import Link from "next/link"
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { GALLERY_FOLDERS } from "@/lib/galleries"
import { SITE_CONFIG } from "@/lib/site-config"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Marca */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo-marcia-festas.png"
                alt=""
                width={36}
                height={36}
                className="w-9 h-9 rounded-full object-cover"
              />
              <span className="font-serif text-xl font-bold text-background">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="text-background/75 text-sm leading-relaxed max-w-xs">
              Decoração de festas e eventos em {SITE_CONFIG.city} há mais de 15 anos.
            </p>
            <div className="flex gap-2.5">
              <a
                href={SITE_CONFIG.whatsappShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="size-10 bg-background/10 rounded-lg flex items-center justify-center text-background hover:bg-background/20 transition-colors"
                aria-label="WhatsApp da Marcia Festas"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="size-10 bg-background/10 rounded-lg flex items-center justify-center text-background hover:bg-background/20 transition-colors"
                aria-label="Instagram da Marcia Festas"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="size-10 bg-background/10 rounded-lg flex items-center justify-center text-background hover:bg-background/20 transition-colors"
                aria-label="Facebook da Marcia Festas"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Pastas de fotos */}
          <div className="col-span-1 lg:col-span-2">
            <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-background/90 mb-3.5 sm:mb-4">
              Pastas de Fotos
            </h2>
            <ul className="space-y-2.5">
              {GALLERY_FOLDERS.map((folder) => (
                <li key={folder.id}>
                  <Link
                    href={folder.href}
                    className="text-sm text-background/75 hover:text-background transition-colors"
                  >
                    {folder.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navegação */}
          <div className="col-span-1 lg:col-span-2">
            <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-background/90 mb-3.5 sm:mb-4">
              Navegação
            </h2>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="text-sm text-background/75 hover:text-background transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/#pastas" className="text-sm text-background/75 hover:text-background transition-colors">
                  Pastas de Fotos
                </Link>
              </li>
              <li>
                <Link href="/#sobre" className="text-sm text-background/75 hover:text-background transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/#contato" className="text-sm text-background/75 hover:text-background transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div className="col-span-2 lg:col-span-4">
            <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-background/90 mb-3.5 sm:mb-4">
              Contato
            </h2>
            <ul className="space-y-3">
              <li>
                <a
                  href={SITE_CONFIG.whatsappShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-background/75 hover:text-background transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex items-start gap-2 text-sm text-background/75 hover:text-background transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-sm text-background/75 hover:text-background transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 pt-6 border-t border-background/15 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-background/60">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. Todos os direitos reservados.</p>
          <p>{SITE_CONFIG.city}</p>
        </div>
      </div>
    </footer>
  )
}
