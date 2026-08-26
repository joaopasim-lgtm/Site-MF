import { GalleryPage } from "@/components/gallery-page"

const images = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20190127_152020300-NN3zIfbZ3XFx6Yg9SfCnZcRIFrMLXL.jpg",
    alt: "Mesa de festa infantil com decoração de ursinhos em azul e dourado",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20190216_133639220-eQTyIceafGuB3SWIhAKl00nj80Ixxa.jpg",
    alt: "Decoração de festa infantil com balões verdes e laranja e tema fazendinha",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20200721_161257-hFUlQ588fnK8ElhVnA21d2hk4jWy9M.jpg",
    alt: "Mesa de festa infantil com decoração de unicórnio em tons pastel",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1551137250174-1eyIPxO00CuJ4bOIWYA6KEaChDIFqF.jpg",
    alt: "Mesa de festa infantil colorida com personagens e balões",
  },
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
