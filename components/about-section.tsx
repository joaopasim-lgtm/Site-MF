import { Award, Users, Calendar, Heart } from "lucide-react"

const stats = [
  { number: "500+", label: "Eventos Realizados", icon: Calendar },
  { number: "15", label: "Anos de Experiência", icon: Award },
  { number: "10k+", label: "Clientes Satisfeitos", icon: Users },
  { number: "100%", label: "Dedicação", icon: Heart },
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <p className="text-primary text-sm tracking-[0.2em] uppercase mb-3">Sobre Nós</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Dedicados a Criar Memórias Inesquecíveis
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Há mais de 15 anos, a Marcia Festas transforma sonhos em realidade. 
                Nascemos da paixão por criar momentos especiais e da vontade de 
                proporcionar experiências únicas para nossos clientes.
              </p>
              <p>
                Nossa equipe é formada por profissionais experientes e criativos, 
                comprometidos em entregar eventos que superam expectativas. Cada 
                detalhe é cuidadosamente planejado para garantir que seu momento 
                seja perfeito.
              </p>
              <p>
                Do primeiro contato até o último convidado ir embora, estamos ao 
                seu lado para garantir uma celebração memorável.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={index}
                  className="bg-secondary rounded-2xl p-6 lg:p-8 text-center group hover:bg-primary transition-colors duration-300"
                >
                  <Icon className="w-8 h-8 mx-auto mb-4 text-primary group-hover:text-primary-foreground transition-colors" />
                  <div className="text-3xl lg:text-4xl font-bold text-foreground group-hover:text-primary-foreground transition-colors mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground group-hover:text-primary-foreground/80 transition-colors">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Values */}
        <div className="mt-20 pt-20 border-t border-border">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Nossos Valores
            </h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: "Excelência",
                description: "Buscamos a perfeição em cada detalhe, garantindo eventos que superam expectativas.",
              },
              {
                title: "Criatividade",
                description: "Inovamos constantemente para criar experiências únicas e personalizadas.",
              },
              {
                title: "Compromisso",
                description: "Dedicação total ao seu evento, do planejamento à execução impecável.",
              },
            ].map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
