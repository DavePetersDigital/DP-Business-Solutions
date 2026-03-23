"use client"

import { motion } from "framer-motion"
import {
  BarChart2,
  Brain,
  Cog,
  Link2,
  MessageSquare,
  RefreshCw,
} from "lucide-react"
import { Chip } from "./ui/Chip"
import { Button } from "./ui/Button"
import { StatsRow, HERO_STATS } from "./StatsRow"
import { fadeUp, stagger } from "@/lib/motion"

const capabilities = [
  {
    icon: Cog,
    title: "AI-powered automation systems",
    sub: "End-to-end workflows that run without you",
  },
  {
    icon: MessageSquare,
    title: "Conversational AI and voice agents",
    sub: "Engage, qualify, and respond 24/7",
  },
  {
    icon: BarChart2,
    title: "Data and reporting automation",
    sub: "Real-time insight without manual effort",
  },
  {
    icon: Link2,
    title: "CRM and tool integrations",
    sub: "Your existing tools, working intelligently together",
  },
  {
    icon: RefreshCw,
    title: "Lead nurturing and follow-up",
    sub: "No opportunity ever falls through the cracks",
  },
  {
    icon: Brain,
    title: "Custom AI solutions",
    sub: "Built around your specific business processes",
  },
]

export function HeroHome() {
  return (
    <section className="bg-steel pt-[200px] pb-8 sm:pb-10">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[11fr_9fr] lg:items-start lg:gap-10 lg:px-8 lg:pb-2">
        <motion.div
          className="flex flex-col justify-center py-3 sm:py-4 lg:py-6"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <Chip variant="maroon">AI and Automation - Brisbane SMBs</Chip>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="text-hero mt-4 text-maroon sm:mt-5"
          >
            Technology That Transforms Your Business
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-[520px] text-body-lg font-light text-white sm:mt-4"
          >
            We partner with small and medium businesses to implement AI and automation solutions
            that do the work your team should not have to - so you can focus on what you do best.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-5 flex flex-wrap gap-3 sm:mt-6">
            <Button href="/contact" variant="primary">
              Book a Free Strategy Call
            </Button>
            <Button href="/services" variant="secondary">
              See What We Build
            </Button>
          </motion.div>
          <StatsRow>
            {HERO_STATS.map((s) => (
              <motion.div key={s.value} variants={fadeUp}>
                <p className="font-heading text-[2.2rem] font-extrabold leading-none text-maroon">
                  {s.value}
                </p>
                <p className="mt-1 font-body text-[0.75rem] font-normal text-muted">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </StatsRow>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: "easeOut" }}
          className="relative rounded-xl border border-maroon-mid bg-maroon p-4 shadow-lg shadow-ink/10 sm:p-5"
        >
          <div
            className="absolute left-4 right-4 top-0 h-0.5 rounded-full bg-gradient-to-r from-steel to-steel-dark/60 sm:left-5 sm:right-5"
            aria-hidden
          />
          <p className="pt-1 font-body text-[0.7rem] font-bold uppercase tracking-widest text-white/50">
            What we implement for you
          </p>
          <ul className="mt-3 divide-y divide-white/10 sm:mt-4">
            {capabilities.map(({ icon: Icon, title, sub }) => (
              <li key={title} className="flex gap-3 py-2 first:pt-0 last:pb-0 sm:py-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-steel-pale p-1.5 text-steel-dark">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="font-body text-[0.87rem] font-semibold text-white">{title}</p>
                  <p className="mt-0.5 font-body text-[0.74rem] font-normal text-white/65">
                    {sub}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
