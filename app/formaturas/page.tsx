import { GalleryPage } from "@/components/gallery-page"

const images = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-08-26%20at%2010.22.48-7pVFeFDMIwC3t2d7aGhyT8MtI8oqGI.jpeg", alt: "Capa de formatura com decoração azul e dourada" },
  { src: "/images/galeria/formatura-1.png", alt: "Salão de formatura decorado" },
  { src: "/images/galeria/formatura-2.png", alt: "Mesa de convidados" },
  { src: "/images/galeria/formatura-3.png", alt: "Pista de dança" },
  { src: "/images/galeria/formatura-4.png", alt: "Detalhes da decoração" },
]

export default function FormaturasPage() {
  return (
    <GalleryPage
      title="Formaturas"
      subtitle="Galeria de Fotos"
      description="Confira nossos eventos de formatura. Organizamos bailes e cerimônias memoráveis para celebrar suas conquistas acadêmicas com toda a grandiosidade que você merece."
      images={images}
    />
  )
}
