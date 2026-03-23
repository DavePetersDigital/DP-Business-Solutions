import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin } from "lucide-react"
import { NAV_LINKS, SITE } from "@/lib/constants"
import { Button } from "./ui/Button"

const serviceItems = [
  "Process Automation",
  "Conversational AI",
  "Lead Management",
  "Reporting Automation",
  "Systems Integration",
  "Custom AI Solutions",
]

export function Footer() {
  return (
    <footer className="border-t-[3px] border-maroon bg-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/images/logo-rect.png"
              alt="DP Business Solutions"
              width={220}
              height={48}
              className="mb-4 h-12 w-auto"
            />
            <p className="max-w-xs text-sm font-light leading-6 text-white/45">
              Partnering with small and medium businesses across Brisbane to implement AI and
              automation solutions that transform how they operate, compete, and grow.
            </p>
          </div>

          <div>
            <p className="mb-4 text-label text-muted">Navigation</p>
            <ul className="space-y-2">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="block text-sm font-normal text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-pale focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-label text-muted">What We Build</p>
            <ul className="space-y-2">
              {serviceItems.map((item) => (
                <li key={item}>
                  <span className="block text-sm font-normal text-white/50">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-label text-muted">Get In Touch</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mb-3 flex items-start gap-2 text-sm text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-pale focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-steel-dark" aria-hidden />
              {SITE.email}
            </a>
            <p className="flex items-start gap-2 text-sm text-white/50">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-steel-dark" aria-hidden />
              {SITE.location}
            </p>
            <Button href="/contact" size="sm" className="mt-4 w-full sm:w-auto">
              Book a Free Call
            </Button>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-6">
          <p className="text-[0.8rem] font-normal text-white/30">
            2025 DP Business Solutions. All rights reserved.
          </p>
          <p className="text-[0.8rem] font-normal text-white/30">{SITE.location}</p>
        </div>
      </div>
    </footer>
  )
}
