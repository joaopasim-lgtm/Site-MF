import { GalleryPage } from "@/components/gallery-page"

const images = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20I%2010.22.49-JQ5qA57bnyiPajXUyno4RQC24WOBQE.jpeg", alt: "Capa de aniversário com decoração rosa e mesa de doces" },
  { src: "/images/galeria/aniversario-1.png", alt: "Decoração sofisticada" },
  { src: "/images/galeria/aniversario-2.png", alt: "Mesa de bolo decorada" },
  { src: "/images/galeria/aniversario-3.png", alt: "Ambiente decorado" },
  { src: "/images/galeria/aniversario-4.png", alt: "Detalhes da festa" },
]

export default function AniversariosPage() {
  return (
    <GalleryPage
      title="Aniversários"
      subtitle="Galeria de Fotos"
      description="Veja nossa galeria de festas de aniversário para todas as idades. Criamos ambientes sofisticados e personalizados para celebrar cada ano de vida com muito estilo."
      images={images}
    />
  )
}
