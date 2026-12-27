import { Award, Calendar, Heart, MapPin } from "lucide-react"
import { SITE_CONFIG } from "@/lib/site-config"

const highlights = [
  { value: "15+ anos", label: "De experiência em decorações", icon: Award },
  { value: "500+", label: "Eventos realizados", icon: Calendar },
  { value: "Sob medida", label: "Cada festa montada com carinho", icon: Heart },
  { value: SITE_CONFIG.city, label: "Atendimento na região", icon: MapPin },
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-12 sm:py-16 lg:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
            <p className="text-xs sm:text-sm font-medium text-primary">Sobre Nós</p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground text-balance">
              Dedicação em cada detalhe da sua festa
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Há mais de 15 anos em {SITE_CONFIG.city}, a {SITE_CONFIG.brandName} ajuda famílias a
              celebrar momentos especiais com decorações criativas, organizadas e feitas com cuidado.
            </p>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Do primeiro atendimento até a montagem final, acompanhamos tudo de perto para que você
              possa aproveitar sua festa com tranquilidade.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            {highlights.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.value}
                  className="bg-card rounded-xl p-4 sm:p-6 border border-border min-w-0"
                >
                  <Icon className="w-5 h-5 text-primary mb-2.5 sm:mb-3" aria-hidden="true" />
                  <div className="font-serif text-lg sm:text-2xl font-bold text-foreground mb-1 leading-tight">
                    {item.value}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-snug">
                    {item.label}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
