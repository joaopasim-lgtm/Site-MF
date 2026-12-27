"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { SITE_CONFIG } from "@/lib/site-config"

const navLinks = [
  { name: "Início", href: "/" },
  { name: "Pastas de Fotos", href: "/#pastas" },
  { name: "Sobre", href: "/#sobre" },
  { name: "Contato", href: "/#contato" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 rounded-lg py-1 min-w-0"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src="/logo-marcia-festas.png"
              alt=""
              width={40}
              height={40}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-border shrink-0"
            />
            <span className="font-serif text-lg sm:text-2xl font-bold text-primary tracking-tight truncate">
              {SITE_CONFIG.brandName}
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <Button asChild size="sm">
              <a
                href={SITE_CONFIG.whatsappShortUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
            </Button>
          </div>

          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <Button asChild size="sm" className="h-10 px-3">
              <a
                href={SITE_CONFIG.whatsappShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar no WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </Button>
            <button
              type="button"
              className="inline-flex items-center justify-center size-10 rounded-lg text-foreground hover:bg-secondary transition-colors cursor-pointer"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
              aria-controls="menu-mobile"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div id="menu-mobile" className="md:hidden pb-4 pt-2 border-t border-border">
            <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-foreground hover:bg-secondary rounded-lg px-3 py-3 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
