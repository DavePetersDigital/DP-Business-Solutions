"use client"

import { motion } from "framer-motion"
import {
  Clock,
  Globe,
  Handshake,
  Mail,
  MapPin,
  MessageCircle,
  Scale,
  Target,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react"
import { Chip } from "@/components/ui/Chip"
import { CTABand } from "@/components/CTABand"
import { Card } from "@/components/ui/Card"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { SITE } from "@/lib/constants"
import { stagger } from "@/lib/motion"

const values = [
  {
    icon: Target,
    title: "Outcomes over outputs",
    body:
      "We measure success by what changes in your business. More revenue, more time, better customer experience. Not by features shipped.",
  },
  {
    icon: Handshake,
    title: "Partnership, not transactions",
    body:
      "We are not a vendor you call when something breaks. We are a partner invested in your success before launch and long after.",
  },
  {
    icon: Wrench,
    title: "Built for you, not adapted for you",
    body:
      "Every solution is designed for your business specifically. We do not adapt a template - we build from your requirements up.",
  },
  {
    icon: MessageCircle,
    title: "Plain English, always",
    body:
      "No jargon. No acronyms. No tech speak. We explain what we are building, why we are building it, and what to expect - in plain language.",
  },
  {
    icon: Scale,
    title: "Honest about fit",
    body:
      "If we do not think we can make a meaningful difference, we will tell you. We would rather lose a sale than deliver something that does not perform.",
  },
  {
    icon: TrendingUp,
    title: "Long-term thinking",
    body:
      "We build with scalability in mind and stay involved as your needs evolve. The businesses we work with grow over time, and so do their systems.",
  },
]

export function AboutContent() {
  return (
    <>
      <section className="min-h-[55vh] bg-ink pt-[200px]">
        <div className="mx-auto flex max-w-[820px] flex-col justify-center px-4 pb-16 pt-10 sm:px-6 lg:px-8">
          <Chip variant="white">About Us</Chip>
          <h1 className="text-page-hero mt-6 text-white">
            We believe every small business has the potential to be something truly remarkable
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-white/60">
            DP Business Solutions was built for the owners and operators who put everything into
            their business - and deserve technology that does the same.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[800px] px-4 sm:px-6 lg:px-8">
          <Chip variant="maroon">Our Story</Chip>
          <h2 className="text-section mt-4 text-ink">Why we started DP Business Solutions</h2>
          <div className="mt-4 h-[3px] w-7 rounded-full bg-maroon" aria-hidden />
          <div className="mt-8 space-y-5 font-body text-base font-normal leading-[1.85] text-body">
            <p>
              There is a particular kind of frustration that small and medium business owners know
              well. You are good at what you do - genuinely excellent, in many cases. You work longer
              hours than anyone who works for you. You care more than anyone else in the room. And
              yet you keep watching opportunities slip past simply because you could not respond
              fast enough, follow up consistently enough, or do five things at once.
            </p>
            <p>That is not a skill gap. It is a systems gap.</p>
          </div>
          <blockquote className="my-8 rounded-r-lg border-l-4 border-maroon bg-maroon-pale p-5">
            <p className="text-pull-quote text-ink">
              &ldquo;We believe every small and medium business has the potential to be something
              truly remarkable - and that the owners behind them are some of the most driven,
              courageous people in the world. They deserve the tools to prove it.&rdquo;
            </p>
          </blockquote>
          <div className="space-y-5 font-body text-base font-normal leading-[1.85] text-body">
            <p>
              We started DP Business Solutions because we believe that gap is fixable - and that
              fixing it changes everything. Not just the revenue numbers, but the daily reality of
              running a business. The difference between being constantly reactive and having systems
              that work for you.
            </p>
            <p>
              Technology, implemented the right way, does not just improve a business - it transforms
              it. It is the bridge that unlocks the potential that was always there. That is why we
              partner with businesses to build AI and automation solutions that give them the
              competitive edge and the capacity to become truly unstoppable.
            </p>
            <p>
              We are based in Brisbane and work with SMBs across industries. We do not have a
              one-size-fits-all product. We have a process that starts with understanding your
              business and ends with a system built specifically for it.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-off py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            chip="What We Stand For"
            title="How we work with every client"
          />
          <motion.div
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {values.map(({ icon: Icon, title, body }) => (
              <Card
                key={title}
                hover
                className="rounded-lg border border-border bg-white p-6 shadow-sm"
              >
                <div className="mb-3 text-maroon">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="font-heading text-[0.97rem] font-semibold text-ink">{title}</h3>
                <p className="mt-3 font-body text-sm font-normal leading-7 text-body">{body}</p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[3fr_2fr] lg:px-8">
          <div>
            <h3 className="font-heading text-xl font-semibold text-ink">
              Based in Brisbane. Built for Australian SMBs.
            </h3>
            <p className="mt-4 font-body text-base font-normal leading-[1.85] text-body">
              We understand the Australian business landscape - the pace, the market, the customers.
              We are not an offshore agency or a software reseller. We are a local team that builds
              real systems for real businesses.
            </p>
            <p className="mt-4 font-body text-base font-normal leading-[1.85] text-body">
              When you work with DP Business Solutions, you work directly with the people building
              your system. No account managers in the middle. No handoffs. Just direct, accountable
              partnership.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-off p-6">
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-steel-dark" aria-hidden />
                <span className="font-body text-sm font-normal text-body">{SITE.location}</span>
              </li>
              <li className="flex gap-3">
                <Globe className="mt-0.5 h-5 w-5 shrink-0 text-steel-dark" aria-hidden />
                <span className="font-body text-sm font-normal text-body">
                  dpbusinesssolutions.com.au
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-steel-dark" aria-hidden />
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-body text-sm font-normal text-body underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-steel-dark" aria-hidden />
                <span className="font-body text-sm font-normal text-body">
                  Response within a few hours - always
                </span>
              </li>
              <li className="flex gap-3">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-steel-dark" aria-hidden />
                <span className="font-body text-sm font-normal text-body">
                  Happy to meet in person
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <CTABand
        heading="Ready to find out what is possible for your business?"
        body="Book a free 30-minute strategy call. We will learn about your business, talk through where AI and automation can make the biggest difference, and give you an honest assessment - no pitch, no pressure."
      />
    </>
  )
}
