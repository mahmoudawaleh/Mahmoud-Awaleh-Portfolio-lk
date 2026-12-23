import type React from "react"
import type { Metadata, Viewport } from "next"
import { Krub, Lexend } from "next/font/google"
import "./globals.css"

import { identity } from "@/lib/identity"

const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend", display: "swap" })
const krub = Krub({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-krub",
  display: "swap",
})

const { organization, positioning, links } = identity
const siteTitle = `${organization.name} | ${organization.founder}`

export const metadata: Metadata = {
  metadataBase: new URL(links.website),
  title: siteTitle,
  description: organization.description,
  keywords: [
    organization.name,
    organization.founder,
    positioning.primary,
    positioning.secondary,
    positioning.tertiary,
    "Digital public infrastructure",
    "Governance systems",
    "Institutional design",
    organization.country,
    "Hargeisa",
  ],
  authors: [{ name: organization.founder }],
  creator: organization.founder,
  publisher: organization.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: links.website,
    title: siteTitle,
    description: organization.master_description,
    siteName: organization.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${organization.founder} | ${positioning.primary}`,
    description: organization.description,
    creator: "@mahmoudawaleh",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#09090B" },
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark bg-background ${lexend.variable} ${krub.variable}`}>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-[#171A1C]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
