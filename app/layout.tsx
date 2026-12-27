import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Marcia Festas | Decoração de Festas e Eventos",
    template: "%s | Marcia Festas",
  },
  description:
    "Decoração para festas infantis, aniversários, casamentos e formaturas em Cruzeiro do Sul - PR. Veja nossas pastas de fotos e peça seu orçamento.",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo principal
        </a>
        {children}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  )
}
