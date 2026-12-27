import type { Metadata } from "next"
import { GalleryPage } from "@/components/gallery-page"
import { getGalleryFolder } from "@/lib/galleries"

const folder = getGalleryFolder("formaturas")

export const metadata: Metadata = {
  title: folder.title,
  description: folder.description,
}

export default function FormaturasPage() {
  return <GalleryPage folder={folder} />
}
