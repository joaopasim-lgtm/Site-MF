import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FolderOpen, Images } from "lucide-react"
import { GALLERY_FOLDERS, formatPhotoCount } from "@/lib/galleries"

export function CatalogSection() {
  return (
    <section id="pastas" className="py-12 sm:py-16 lg:py-24 bg-secondary border-y border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-7 sm:mb-12">
          <p className="text-xs sm:text-sm font-medium text-primary mb-1.5 sm:mb-2">
            Nosso Trabalho
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground mb-2 sm:mb-3 text-balance">
            Pastas de Fotos
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Toque em uma pasta para ver as fotos reais das nossas decorações.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {GALLERY_FOLDERS.map((folder, index) => (
            <Link
              key={folder.id}
              href={folder.href}
              className="group flex flex-col min-w-0 focus-visible:rounded-xl"
            >
              {/* Aba superior de pasta */}
              <div className="flex items-center gap-1.5 w-fit px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-t-lg bg-card border border-b-0 border-border text-[11px] sm:text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors">
                <FolderOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>{formatPhotoCount(folder.photos.length)}</span>
              </div>

              {/* Corpo da pasta */}
              <div className="flex-1 flex flex-col bg-card rounded-b-xl rounded-tr-xl overflow-hidden border border-border group-hover:border-primary/40 transition-colors">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={folder.cover.src}
                    alt={folder.cover.alt}
                    fill
                    priority={index < 2}
                    fetchPriority={index === 0 ? "high" : undefined}
                    loading={index < 2 ? undefined : "lazy"}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 inline-flex items-center gap-1 rounded-md bg-black/65 text-white px-1.5 sm:px-2 py-0.5 sm:py-1 text-[11px] sm:text-xs font-medium backdrop-blur-xs">
                    <Images className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                    {folder.photos.length}
                  </span>
                </div>

                <div className="p-3 sm:p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-base sm:text-xl font-semibold text-foreground mb-1 sm:mb-1.5 leading-snug">
                    {folder.title}
                  </h3>
                  <p className="hidden sm:block text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {folder.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-medium text-primary mt-auto pt-1 sm:pt-0">
                    Abrir pasta
                    <ArrowRight
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
