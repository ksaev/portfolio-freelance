import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Alex Martin - Freelance Full-stack Developer & UI/UX Designer",
  description:
    "Développeur freelance africain expert en React, Next.js et design UI/UX. Je transforme vos idées en expériences digitales performantes et accessibles.",
  keywords:
    "freelance développement web, design UI/UX freelance, développeur React freelance, portfolio freelance web, développeur africain, Next.js expert",
  authors: [{ name: "Alex Martin" }],
  creator: "Alex Martin",
  publisher: "Alex Martin",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://alexmartin.dev",
    title: "Alex Martin - Freelance Full-stack Developer & UI/UX Designer",
    description:
      "Développeur freelance africain expert en React, Next.js et design UI/UX. Je transforme vos idées en expériences digitales performantes.",
    siteName: "Alex Martin Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Alex Martin - Développeur Freelance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Martin - Freelance Full-stack Developer & UI/UX Designer",
    description: "Développeur freelance africain expert en React, Next.js et design UI/UX.",
    images: ["/og-image.png"],
    creator: "@alexmartin_dev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <head>
        <link rel="canonical" href="https://alexmartin.dev" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
