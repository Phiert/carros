import { Geist, Geist_Mono } from "next/font/google"

import Link from "next/link"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}
    >
      <body>
        <ThemeProvider>
          <nav className="flex gap-6 border-b px-8 py-4 font-medium">
            <Link href="/">Início</Link>
            <Link href="/carros">Carros</Link>
          </nav>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
