import { GalleryPage } from "@/components/gallery-page"

const images = [
  { src: "/images/festa-infantil.png", alt: "Festa infantil decorada" },
  { src: "/images/galeria/infantil-1.png", alt: "Decoração com balões coloridos" },
  { src: "/images/galeria/infantil-2.png", alt: "Mesa de doces temática" },
  { src: "/images/galeria/infantil-3.png", alt: "Ambiente decorado para festa" },
  { src: "/images/galeria/infantil-4.png", alt: "Detalhes da decoração infantil" },
]

export default function FestasInfantisPage() {
  return (
    <GalleryPage
      title="Festas Infantis"
      subtitle="Galeria de Fotos"
      description="Confira nossos trabalhos de decoração e organização de festas infantis. Cada evento é único e especial, criado com muito carinho para tornar o dia do seu filho inesquecível."
      images={images}
    />
  )
}
