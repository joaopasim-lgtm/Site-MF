import Link from "next/link"
import Image from "next/image"
import { Instagram, Facebook, Mail, Phone } from "lucide-react"

const footerLinks = {
  servicos: [
    { name: "Festas Infantis", href: "#catalogo" },
    { name: "Aniversários", href: "#catalogo" },
    { name: "Casamentos", href: "#catalogo" },
    { name: "Formaturas", href: "#catalogo" },
  ],
  empresa: [
    { name: "Sobre Nós", href: "#sobre" },
    { name: "Depoimentos", href: "#depoimentos" },
    { name: "Contato", href: "#contato" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="#" className="text-2xl font-bold mb-4 block">
              Marcia Festas
            </Link>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              Transformamos sonhos em celebrações inesquecíveis há mais de 15 anos. 
              Cada evento é único, assim como você.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/marcia.festas.decor/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/marciafestascruzeirodosul"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/message/PMRDDJUDGBXTJ1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors overflow-hidden"
                aria-label="WhatsApp"
              >
                <Image 
                  src="/images/whatsapp-icon.png" 
                  alt="WhatsApp" 
                  width={20} 
                  height={20}
                  className="w-5 h-5"
                />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Serviços</h4>
            <ul className="space-y-3">
              {footerLinks.servicos.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/message/PMRDDJUDGBXTJ1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  (44) 99837-0370
                </a>
              </li>
              <li>
                <a
                  href="mailto:Marciafestascruzeirodosul@hotmail.com"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Marciafestascruzeirodosul@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} Marcia Festas. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm text-background/50">
            <Link href="#" className="hover:text-background transition-colors">
              Política de Privacidade
            </Link>
            <Link href="#" className="hover:text-background transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
