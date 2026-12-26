export interface GalleryPhoto {
  src: string
  alt: string
  caption: string
}

export interface GalleryFolder {
  id: "infantil" | "aniversario" | "casamento" | "formatura"
  slug: string
  href: string
  title: string
  shortDescription: string
  description: string
  cover: GalleryPhoto
  photos: GalleryPhoto[]
}

/**
 * Pastas de fotos reais da Marcia Festas.
 * Para adicionar novas fotos a qualquer pasta, basta incluir novos itens no array `photos` da pasta desejada.
 */
export const GALLERY_FOLDERS: GalleryFolder[] = [
  {
    id: "infantil",
    slug: "festas-infantis",
    href: "/festas-infantis",
    title: "Festas Infantis",
    shortDescription: "Decorações temáticas cheias de cor, balões e carinho para os pequenos.",
    description:
      "Confira alguns dos nossos trabalhos reais em festas infantis. Cada tema é montado com cuidado para tornar o dia das crianças inesquecível.",
    cover: {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-08-26%20at%2010.22.48-GhJCUzkFdVWBhObrYLKUx9r4Zq05L4.jpeg",
      alt: "Decoração de festa infantil em tons de rosa com painel temático e mesa decorada",
      caption: "Decoração infantil em tons de rosa",
    },
    photos: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-08-26%20at%2010.22.48-GhJCUzkFdVWBhObrYLKUx9r4Zq05L4.jpeg",
        alt: "Decoração de festa infantil em tons de rosa com painel temático e mesa decorada",
        caption: "Decoração infantil em tons de rosa",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20190216_133639220-eQTyIceafGuB3SWIhAKl00nj80Ixxa.jpg",
        alt: "Decoração de festa infantil tema fazendinha com balões verdes e laranja",
        caption: "Tema fazendinha com arco de balões",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20200721_161257-hFUlQ588fnK8ElhVnA21d2hk4jWy9M.jpg",
        alt: "Mesa de festa infantil tema unicórnio em tons pastel",
        caption: "Tema unicórnio em tons pastel",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1551137250174-1eyIPxO00CuJ4bOIWYA6KEaChDIFqF.jpg",
        alt: "Mesa de festa infantil colorida com personagens e balões",
        caption: "Decoração colorida com personagens e balões",
      },
    ],
  },
  {
    id: "aniversario",
    slug: "aniversarios",
    href: "/aniversarios",
    title: "Aniversários",
    shortDescription: "Mesas de doces e ambientes personalizados para celebrar todas as idades.",
    description:
      "Veja decorações reais de aniversários preparados com elegância e atenção aos detalhes para comemorar cada fase da vida.",
    cover: {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20I%2010.22.49-Jh6DHhbDnAU4Ws391jdFKFHVCmwZ5z.jpeg",
      alt: "Decoração de aniversário em tons de rosa com painel e mesa de doces",
      caption: "Decoração de aniversário com mesa de doces",
    },
    photos: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20I%2010.22.49-Jh6DHhbDnAU4Ws391jdFKFHVCmwZ5z.jpeg",
        alt: "Decoração de aniversário em tons de rosa com painel e mesa de doces",
        caption: "Decoração de aniversário com mesa de doces",
      },
    ],
  },
  {
    id: "casamento",
    slug: "casamentos",
    href: "/casamentos",
    title: "Casamentos",
    shortDescription: "Cerimônias e recepções românticas planejadas com delicadeza em cada detalhe.",
    description:
      "Conheça nosso trabalho em decorações de casamento, com arranjos florais e composições pensadas para um dia especial.",
    cover: {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-08-ZxeUqI4TDrZ9RG9Y1NEUX3GJUnDzfm.jpeg",
      alt: "Decoração de cerimônia de casamento em branco e verde",
      caption: "Cerimônia de casamento em branco e verde",
    },
    photos: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-08-ZxeUqI4TDrZ9RG9Y1NEUX3GJUnDzfm.jpeg",
        alt: "Decoração de cerimônia de casamento em branco e verde",
        caption: "Cerimônia de casamento em branco e verde",
      },
    ],
  },
  {
    id: "formatura",
    slug: "formaturas",
    href: "/formaturas",
    title: "Formaturas",
    shortDescription: "Ambientes elegantes e marcantes para celebrar suas grandes conquistas.",
    description:
      "Confira nossa decoração para formaturas, com composições sofisticadas para marcar o encerramento de um ciclo importante.",
    cover: {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%2020-xnaQ03ma9foPYAEet9h1BrfWso4hHb.jpeg",
      alt: "Decoração de formatura em azul e dourado",
      caption: "Decoração de formatura em azul e dourado",
    },
    photos: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%2020-xnaQ03ma9foPYAEet9h1BrfWso4hHb.jpeg",
        alt: "Decoração de formatura em azul e dourado",
        caption: "Decoração de formatura em azul e dourado",
      },
    ],
  },
]

export function getGalleryFolder(slug: string): GalleryFolder {
  const folder = GALLERY_FOLDERS.find((item) => item.slug === slug)
  if (!folder) {
    throw new Error(`Pasta de galeria não encontrada: ${slug}`)
  }
  return folder
}

export function formatPhotoCount(count: number): string {
  return count === 1 ? "1 foto" : `${count} fotos`
}
