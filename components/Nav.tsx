"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS, SITE } from "@/lib/constants"
import { Button } from "./ui/Button"

export function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-border bg-white transition-shadow duration-200 ${
        scrolled ? "shadow-md shadow-ink/5" : "shadow-none"
      }`}
    >
      <div className="mx-auto flex min-h-[168px] max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:grid lg:min-h-[176px] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 lg:px-8 lg:py-4">
        <div className="flex min-w-0 flex-1 items-center justify-start lg:justify-center">
          <Link
            href="/"
            className="relative z-[60] flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4 lg:gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
          >
            <Image
              src="/images/logo-rect.png"
              alt=""
              width={960}
              height={176}
              className="h-36 w-auto shrink-0 sm:h-40"
              priority
            />
            <span className="font-heading font-semibold leading-tight tracking-tight text-maroon text-[1.265625rem] sm:text-[1.40625rem] lg:text-[1.6875rem]">
              {SITE.name}
            </span>
          </Link>
        </div>

        <nav
          className="hidden items-center justify-center gap-8 lg:flex lg:justify-self-center"
          aria-label="Main"
        >
          {NAV_LINKS.map(({ label, href }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`font-body text-[0.82rem] font-semibold uppercase tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 ${
                  active
                    ? "rounded-full bg-maroon-pale px-3 py-1.5 text-maroon"
                    : "text-muted hover:text-ink"
                }`}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden justify-self-end lg:flex lg:items-center">
          <Button
            href="/contact"
            className="!bg-maroon hover:!scale-[1.02] hover:!bg-maroon-mid"
          >
            Book a Free Call
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-md text-ink lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-40 flex flex-col bg-ink lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex justify-end p-4 pt-[calc(1rem+env(safe-area-inset-top))]">
            <button
              type="button"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-pale focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X className="h-7 w-7" aria-hidden />
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-8 px-6 pb-16" aria-label="Mobile">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`font-body text-lg font-semibold text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-pale focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${
                  pathname === href ? "text-maroon-pale" : ""
                }`}
              >
                {label}
              </Link>
            ))}
            <Button href="/contact" variant="white" className="mt-4" onClick={() => setOpen(false)}>
              Book a Free Call
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
