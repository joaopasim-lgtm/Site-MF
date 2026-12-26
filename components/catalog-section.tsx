import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FolderOpen, Images } from "lucide-react"
import { GALLERY_FOLDERS, formatPhotoCount } from "@/lib/galleries"

export function CatalogSection() {
  return (
    <section id="pastas" className="py-16 lg:py-24 bg-secondary border-y border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-primary mb-2">
            Nosso Trabalho
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-3 text-balance">
            Pastas de Fotos
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Escolha uma categoria para abrir a pasta e ver fotos reais das nossas decorações.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY_FOLDERS.map((folder) => (
            <Link
              key={folder.id}
              href={folder.href}
              className="group flex flex-col focus-visible:rounded-xl"
            >
              {/* Aba superior de pasta */}
              <div className="flex items-center gap-1.5 w-fit px-3.5 py-1.5 rounded-t-lg bg-card border border-b-0 border-border text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors">
                <FolderOpen className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>{formatPhotoCount(folder.photos.length)}</span>
              </div>

              {/* Corpo da pasta */}
              <div className="flex-1 flex flex-col bg-card rounded-b-xl rounded-tr-xl overflow-hidden border border-border group-hover:border-primary/40 transition-colors">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={folder.cover.src}
                    alt={folder.cover.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-black/65 text-white px-2 py-1 text-xs font-medium backdrop-blur-xs">
                    <Images className="w-3.5 h-3.5" aria-hidden="true" />
                    {folder.photos.length}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-1.5">
                    {folder.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {folder.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Abrir pasta
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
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
