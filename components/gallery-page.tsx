"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ChevronLeft, ChevronRight, FolderOpen, Instagram, X, ZoomIn } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import {
  GALLERY_FOLDERS,
  formatPhotoCount,
  type GalleryFolder,
} from "@/lib/galleries"
import { SITE_CONFIG, buildWhatsAppMessageUrl } from "@/lib/site-config"

interface GalleryPageProps {
  folder: GalleryFolder
}

export function GalleryPage({ folder }: GalleryPageProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const photos = folder.photos
  const hasMultiplePhotos = photos.length > 1
  const currentPhoto = selectedIndex !== null ? photos[selectedIndex] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedIndex !== null) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [selectedIndex])

  useEffect(() => {
    if (selectedIndex === null || !hasMultiplePhotos) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault()
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length))
      } else if (event.key === "ArrowLeft") {
        event.preventDefault()
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        )
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedIndex, hasMultiplePhotos, photos.length])

  const openPhoto = (index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setSelectedIndex(index)
  }

  const closeLightbox = () => {
    setSelectedIndex(null)
    triggerRef.current?.focus()
  }

  const showPrevious = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length,
    )
  }

  const showNext = () => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length))
  }

  const quoteWhatsAppHref = buildWhatsAppMessageUrl(
    `Olá! Vi a pasta de ${folder.title} no site da ${SITE_CONFIG.brandName} e gostaria de pedir um orçamento.`,
  )

  return (
    <>
      <Header />
      <main id="conteudo" className="flex-1 bg-background">
        {/* Cabeçalho da pasta */}
        <section className="py-10 sm:py-14 bg-secondary border-b border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/#pastas"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Voltar para todas as pastas
            </Link>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-1.5 text-sm font-medium text-primary mb-2">
                  <FolderOpen className="w-4 h-4" aria-hidden="true" />
                  Pasta de Fotos · {formatPhotoCount(photos.length)}
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 text-balance">
                  {folder.title}
                </h1>
                <p className="text-muted-foreground text-base leading-relaxed text-pretty">
                  {folder.description}
                </p>
              </div>
            </div>

            {/* Navegação rápida entre pastas */}
            <nav
              aria-label="Outras pastas de fotos"
              className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-border"
            >
              {GALLERY_FOLDERS.map((item) => {
                const isActive = item.slug === folder.slug
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-border hover:bg-muted"
                    }`}
                  >
                    <span>{item.title}</span>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded ${
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {item.photos.length}
                    </span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </section>

        {/* Grade de fotos reais */}
        <section className="py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={
                photos.length === 1
                  ? "grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
                  : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              }
            >
              {photos.map((photo, index) => (
                <figure
                  key={photo.src}
                  className="bg-card rounded-xl overflow-hidden border border-border flex flex-col"
                >
                  <button
                    type="button"
                    onClick={(event) => openPhoto(index, event.currentTarget)}
                    aria-label={`Ampliar foto: ${photo.caption}`}
                    className="group relative aspect-[4/3] w-full overflow-hidden bg-muted text-left cursor-pointer"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      priority={index === 0}
                      fetchPriority={index === 0 ? "high" : undefined}
                      loading={index === 0 ? undefined : "lazy"}
                      sizes={
                        photos.length === 1
                          ? "(max-width: 768px) 100vw, 50vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      }
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-black/70 text-white px-3 py-1.5 text-xs font-medium backdrop-blur-xs opacity-90 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      Ampliar
                    </span>
                  </button>
                  <figcaption className="px-4 py-3 text-sm text-muted-foreground border-t border-border">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}

              {photos.length < 3 && (
                <div className="bg-secondary/70 rounded-xl border border-dashed border-border p-6 sm:p-8 flex flex-col justify-center gap-4">
                  <div className="space-y-2">
                    <h2 className="font-serif text-xl font-semibold text-foreground">
                      Quer ver mais exemplos de {folder.title.toLowerCase()}?
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Estamos organizando novas fotos reais para esta pasta. Enquanto isso, você
                      pode conferir mais decorações no nosso Instagram ou pedir fotos recentes
                      direto no WhatsApp.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Button asChild size="sm">
                      <a
                        href={quoteWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        Pedir fotos no WhatsApp
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <a
                        href={SITE_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Instagram className="w-4 h-4" aria-hidden="true" />
                        Ver Instagram
                      </a>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA simples */}
        <section className="py-12 sm:py-16 bg-secondary border-t border-border">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground text-balance">
              Gostou das decorações de {folder.title.toLowerCase()}?
            </h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Fale com a gente para conversar sobre a data, o tema e o orçamento da sua festa.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
              <Button size="lg" asChild>
                <a
                  href={quoteWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Pedir Orçamento no WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/#contato">Outras Formas de Contato</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Visualizador nativo acessível (<dialog>) */}
      <dialog
        ref={dialogRef}
        onCancel={(event) => {
          event.preventDefault()
          closeLightbox()
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeLightbox()
          }
        }}
        aria-label={currentPhoto ? `Foto ampliada: ${currentPhoto.caption}` : "Visualizador de foto"}
        className="m-auto w-[min(94vw,64rem)] max-h-[92vh] bg-transparent p-0 border-0 overflow-visible"
      >
        {currentPhoto && (
          <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-2xl flex flex-col">
            <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-border">
              <p className="text-sm font-medium text-foreground truncate">
                {currentPhoto.caption}
                {hasMultiplePhotos && selectedIndex !== null && (
                  <span className="text-muted-foreground font-normal ml-2">
                    ({selectedIndex + 1} de {photos.length})
                  </span>
                )}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fechar visualização"
                className="inline-flex items-center justify-center size-10 rounded-lg text-foreground hover:bg-secondary transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-black/95 h-[68vh] sm:h-[74vh] w-full flex items-center justify-center">
              <Image
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                fill
                sizes="94vw"
                className="object-contain p-2 sm:p-4"
              />

              {hasMultiplePhotos && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center size-11 rounded-full bg-black/65 text-white hover:bg-black/85 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Próxima foto"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center size-11 rounded-full bg-black/65 text-white hover:bg-black/85 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
