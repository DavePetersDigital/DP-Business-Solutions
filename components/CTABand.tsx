"use client"

import { motion } from "framer-motion"
import { Button } from "./ui/Button"
import { fadeUp } from "@/lib/motion"

type CTABandProps = {
  heading?: string
  body?: string
  buttonLabel?: string
  buttonHref?: string
}

export function CTABand({
  heading = "Ready to see what AI can do for your business?",
  body = "Book a free 30-minute strategy call. No hard sell, no obligation - just an honest conversation about where your business is and what is possible.",
  buttonLabel = "Book a Free Strategy Call",
  buttonHref = "/contact",
}: CTABandProps) {
  return (
    <section className="bg-maroon py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-section text-white">{heading}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-body-lg text-white/80">{body}</p>
          <div className="mt-8 flex justify-center">
            <Button href={buttonHref} variant="white">
              {buttonLabel}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
