"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Mariana Silva",
    role: "Mãe da Julia",
    event: "Festa Infantil",
    content: "A festa da minha filha ficou simplesmente perfeita! Cada detalhe foi pensado com muito carinho. A Julia ainda fala sobre a festa até hoje. Recomendo de olhos fechados!",
  },
  {
    id: 2,
    name: "Carlos & Ana",
    role: "Noivos",
    event: "Casamento",
    content: "Nosso casamento foi um sonho realizado. A equipe cuidou de tudo com tanta dedicação que pudemos aproveitar cada momento sem preocupações. Eternamente gratos!",
  },
  {
    id: 3,
    name: "Roberto Mendes",
    role: "Aniversariante",
    event: "Aniversário 50 anos",
    content: "Comemorar meus 50 anos com uma festa organizada pela Marcia Festas foi a melhor decisão. A decoração elegante e o serviço impecável impressionaram todos os convidados.",
  },
  {
    id: 4,
    name: "Turma de Medicina 2024",
    role: "Formandos",
    event: "Formatura",
    content: "Nossa formatura foi inesquecível! A organização foi impecável do início ao fim. Conseguiram captar exatamente o que queríamos para nossa celebração.",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToPrevious = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section id="depoimentos" className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary-foreground/70 text-sm tracking-[0.2em] uppercase mb-3">Depoimentos</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            O Que Nossos Clientes Dizem
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Quote Icon */}
            <Quote className="w-16 h-16 mx-auto mb-8 text-primary-foreground/20" />

            {/* Content */}
            <div className="text-center min-h-[200px] flex flex-col justify-center">
              <p className="text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed mb-8 text-pretty">
                {`"${testimonials[currentIndex].content}"`}
              </p>
              
              <div>
                <p className="font-semibold text-lg">{testimonials[currentIndex].name}</p>
                <p className="text-primary-foreground/70 text-sm">
                  {testimonials[currentIndex].role} • {testimonials[currentIndex].event}
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center items-center gap-4 mt-12">
              <button
                onClick={goToPrevious}
                className="w-12 h-12 rounded-full border border-primary-foreground/30 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors"
                aria-label="Depoimento anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setIsAutoPlaying(false)
                      setCurrentIndex(index)
                    }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "bg-primary-foreground w-8"
                        : "bg-primary-foreground/30"
                    }`}
                    aria-label={`Ir para depoimento ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={goToNext}
                className="w-12 h-12 rounded-full border border-primary-foreground/30 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors"
                aria-label="Próximo depoimento"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
