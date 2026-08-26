"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Heart, GraduationCap, Cake } from "lucide-react"

const categories = [
  {
    id: "infantil",
    title: "Festas Infantis",
    description: "Magia e diversão para os pequenos. Transformamos a imaginação em realidade com decorações temáticas, brincadeiras e muito mais.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-08-26%20at%2010.22.48-GhJCUzkFdVWBhObrYLKUx9r4Zq05L4.jpeg",
    icon: Sparkles,
    href: "/festas-infantis",
    features: ["Decoração temática", "Animação", "Mesa de doces", "Lembrancinhas"],
  },
  {
    id: "aniversario",
    title: "Aniversários",
    description: "Celebre mais um ano de vida com estilo e elegância. Criamos ambientes sofisticados para todas as idades.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20I%2010.22.49-Jh6DHhbDnAU4Ws391jdFKFHVCmwZ5z.jpeg",
    icon: Cake,
    href: "/aniversarios",
    features: ["Decoração personalizada", "Buffet completo", "DJ e som", "Iluminação especial"],
  },
  {
    id: "casamento",
    title: "Casamentos",
    description: "O dia mais especial merece uma celebração perfeita. Cuidamos de cada detalhe para tornar seu casamento inesquecível.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-08-26%20at%2010.22.48-7pVFeFDMIwC3t2d7aGhyT8MtI8oqGI.jpeg",
    icon: Heart,
    href: "/casamentos",
    features: ["Cerimônia completa", "Recepção elegante", "Decoração floral", "Cerimonial"],
  },
  {
    id: "formatura",
    title: "Formaturas",
    description: "Comemore suas conquistas com grandiosidade. Organizamos bailes e cerimônias de formatura memoráveis.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%2020-xnaQ03ma9foPYAEet9h1BrfWso4hHb.jpeg",
    icon: GraduationCap,
    href: "/formaturas",
    features: ["Baile de formatura", "Cerimônia de colação", "Fotografia", "Convites"],
  },
]

export function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState(categories[0])

  return (
    <section id="catalogo" className="py-20 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-3">Nossos Serviços</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Catálogo de Festas
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Oferecemos soluções completas para todos os tipos de celebração. 
            Escolha a categoria e descubra como podemos tornar seu evento especial.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all ${
                  activeCategory.id === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.title}
              </button>
            )
          })}
        </div>

        {/* Active Category Display */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src={activeCategory.image}
              alt={activeCategory.title}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <activeCategory.icon className="w-4 h-4" />
              {activeCategory.title}
            </div>
            
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground text-balance">
              {activeCategory.title}
            </h3>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              {activeCategory.description}
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3">
              {activeCategory.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-foreground"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {feature}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <Button size="lg" asChild>
                <Link href={activeCategory.href}>
                  Ver Galeria
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/#contato">
                  Solicitar Orçamento
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link
                key={category.id}
                href={category.href}
                className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 transition-all"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/10 transition-colors" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-primary" />
                    <h4 className="font-semibold text-foreground">{category.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {category.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-3 group-hover:gap-2 transition-all">
                    Ver galeria
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
