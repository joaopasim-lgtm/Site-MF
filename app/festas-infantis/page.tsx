import type { Metadata } from "next"
import { GalleryPage } from "@/components/gallery-page"
import { getGalleryFolder } from "@/lib/galleries"

const folder = getGalleryFolder("festas-infantis")

export const metadata: Metadata = {
  title: folder.title,
  description: folder.description,
}

export default function FestasInfantisPage() {
  return <GalleryPage folder={folder} />
}
