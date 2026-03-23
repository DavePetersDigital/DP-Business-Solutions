import type { Metadata } from "next"
import { Plus_Jakarta_Sans, DM_Sans, Lora } from "next/font/google"
import "./globals.css"
import { Nav } from "@/components/Nav"
import { Footer } from "@/components/Footer"
import { SITE } from "@/lib/constants"

const heading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
})

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
})

const accent = Lora({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  variable: "--font-accent",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "DP Business Solutions | AI and Automation for Brisbane SMBs",
    template: "%s | DP Business Solutions",
  },
  description:
    "We partner with Brisbane small and medium businesses to implement AI and automation solutions that transform operations, improve customer experience, and drive sustainable growth.",
  keywords: [
    "AI agency Brisbane",
    "business automation Brisbane",
    "AI solutions SMB",
    "automation consulting Brisbane",
    "AI implementation Brisbane",
  ],
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: SITE.url,
    siteName: SITE.name,
    description:
      "We partner with Brisbane small and medium businesses to implement AI and automation solutions that transform operations, improve customer experience, and drive sustainable growth.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/images/logo-round.png",
    apple: "/images/logo-round.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-AU"
      className={`${heading.variable} ${body.variable} ${accent.variable}`}
    >
      <body className="min-h-screen bg-white font-body text-base font-normal leading-[1.8] text-body antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
