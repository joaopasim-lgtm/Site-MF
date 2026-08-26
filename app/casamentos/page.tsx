import { GalleryPage } from "@/components/gallery-page"

const images = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-08-26%20at%2010.22.48-7pVFeFDMIwC3t2d7aGhyT8MtI8oqGI.jpeg", alt: "Capa de casamento com cerimônia decorada em branco e verde" },
  { src: "/images/galeria/casamento-1.png", alt: "Mesa de recepção elegante" },
  { src: "/images/galeria/casamento-2.png", alt: "Arco de cerimônia decorado" },
  { src: "/images/galeria/casamento-3.png", alt: "Mesa do bolo de casamento" },
  { src: "/images/galeria/casamento-4.png", alt: "Salão decorado" },
]

export default function CasamentosPage() {
  return (
    <GalleryPage
      title="Casamentos"
      subtitle="Galeria de Fotos"
      description="Inspire-se com nossos casamentos. Cuidamos de cada detalhe para tornar o dia mais especial da sua vida verdadeiramente inesquecível, com decorações românticas e elegantes."
      images={images}
    />
  )
}
