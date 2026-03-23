"use client"

import { Fragment } from "react"
import { motion } from "framer-motion"
import { Bot, CheckCircle2, Contact, GitBranch, LineChart, Sparkles, Zap } from "lucide-react"
import { Chip } from "@/components/ui/Chip"
import { CTABand } from "@/components/CTABand"
import { Card } from "@/components/ui/Card"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { stagger } from "@/lib/motion"

const services = [
  {
    icon: Zap,
    title: "Business Process Automation",
    lead: "Turn repetitive manual work into intelligent, automatic workflows.",
    body:
      "We map your existing processes, identify every point of friction and manual effort, and replace them with automated workflows that run reliably every time. From customer onboarding to internal approvals, data entry, and reporting - if your team does it repeatedly, we can automate it.",
    tags: ["Process Mapping", "Workflow Automation", "Systems Integration"],
  },
  {
    icon: Bot,
    title: "Conversational AI and Voice Agents",
    lead: "Engage with your customers 24/7 - intelligently, and in your voice.",
    body:
      "We design and deploy AI chat and voice agents trained specifically on your business - your products, your services, your tone. They answer questions, handle enquiries, qualify prospects, and take action around the clock. Your customers get an instant professional response at any hour.",
    tags: ["AI Chatbots", "Voice AI", "24/7 Availability", "Lead Qualification"],
  },
  {
    icon: Contact,
    title: "Lead Management and Nurture Systems",
    lead: "Capture every lead. Qualify automatically. Convert more.",
    body:
      "End-to-end systems that handle the complete lead journey - from first contact through qualification, follow-up, nurturing, and booking. No lead goes unanswered. No follow-up gets forgotten. Every opportunity is tracked and acted on automatically.",
    tags: ["Lead Capture", "Auto-qualification", "Follow-up Automation", "CRM Integration"],
  },
  {
    icon: LineChart,
    title: "Reporting and Analytics Automation",
    lead: "Real-time visibility across your business - without the manual effort.",
    body:
      "Connect your data sources, automate your reporting pipelines, and get dashboards and alerts that give you the information you need when you need it. Make faster decisions based on accurate, up-to-date data.",
    tags: ["Dashboard Automation", "Data Integration", "Scheduled Reporting", "KPI Tracking"],
  },
  {
    icon: GitBranch,
    title: "Systems and CRM Integration",
    lead: "Make your existing tools work together the way they should.",
    body:
      "Most businesses run multiple platforms that do not talk to each other. We build the integrations that connect your CRM, email platform, calendar, project management, and communication channels into a single coherent operational system - eliminating double-entry and information silos.",
    tags: ["CRM Integration", "API Connections", "Zapier", "Make", "Custom Integrations"],
  },
  {
    icon: Sparkles,
    title: "Custom AI Solutions",
    lead: "If you have a challenge that standard tools do not solve - we build for it.",
    body:
      "Not every problem fits a pre-built solution. If you have a specific business challenge that requires something purpose-built - a custom AI model, a bespoke automation pipeline, or an intelligent system designed around a unique workflow - we have the capability to design and build it.",
    tags: ["Custom AI", "Bespoke Automation", "Intelligent Systems", "AI Consultancy"],
  },
]

const processSteps = [
  {
    n: "1",
    title: "Discover",
    week: "Week 1",
    body:
      "We learn your business in detail - current processes, tools, customer journey, pain points, and goals. No assumptions. No pre-decided solutions.",
  },
  {
    n: "2",
    title: "Design",
    week: "Week 1-2",
    body:
      "We map out exactly what we are building and present it clearly before a line of code is written. You review and approve everything.",
  },
  {
    n: "3",
    title: "Build and Integrate",
    week: "Weeks 2-4",
    body:
      "We build your solution, train AI components on your business content, and integrate with your existing tools. Thorough testing before anything goes live.",
  },
  {
    n: "4",
    title: "Launch and Optimise",
    week: "Ongoing",
    body:
      "We go live, monitor performance closely, and continue improving based on real-world data. As your business evolves, your systems evolve with it.",
  },
]

const outcomes = [
  {
    title: "More output, same team",
    body:
      "Your team handles more without working more hours. Automation takes on the volume - your people focus on the work that requires human judgement.",
  },
  {
    title: "No opportunity left behind",
    body:
      "Every enquiry gets responded to. Every lead gets followed up. Every customer interaction is handled - even when your team is offline or at capacity.",
  },
  {
    title: "Faster, better decisions",
    body:
      "With automated reporting and real-time data, you make decisions based on what is happening now - not a manual report compiled the day before.",
  },
  {
    title: "Systems that scale with you",
    body:
      "When you grow, your systems grow with you. Automation scales in a way that headcount alone never could.",
  },
]

export function ServicesContent() {
  return (
    <>
      <section className="min-h-[52vh] bg-ink pt-[200px]">
        <div className="mx-auto max-w-4xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
          <Chip variant="white">What We Build</Chip>
          <h1 className="text-page-hero mt-6 text-white">
            AI and automation solutions built around your business
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-white/60">
            We do not fit your business into a product. We design and build solutions that fit
            exactly how your business works - and what it is trying to achieve.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-off py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            chip="Our Services"
            title="What we build for you"
            body="Every engagement starts with understanding. Every solution is custom-built. Every outcome is measurable."
          />
          <motion.div
            className="mt-12 flex flex-col gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {services.map(({ icon: Icon, title, lead, body, tags }) => (
              <Card
                key={title}
                hover
                className="flex flex-col gap-6 rounded-xl border border-border border-l-4 border-l-maroon bg-white p-8 shadow-sm md:flex-row md:items-start"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-steel-pale p-3 text-steel-dark">
                  <Icon className="h-7 w-7" aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-[1.1rem] font-semibold text-ink">{title}</h3>
                  <p className="mt-1 font-body text-[0.97rem] font-medium text-ink">{lead}</p>
                  <p className="mt-2 font-body text-[0.875rem] font-normal leading-7 text-body">
                    {body}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <Chip key={t} variant="steel" compact>
                        {t}
                      </Chip>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            chip="Our Process"
            chipVariant="steel"
            title="From first conversation to a live system"
            dividerColor="steel"
            body="We follow the same structured process for every engagement - because it works, and because you deserve to know exactly what to expect."
          />

          <div className="mt-14 hidden lg:block">
            <div className="flex w-full items-start justify-between gap-2">
              {processSteps.map((s, i) => (
                <Fragment key={s.n}>
                  <div className="min-w-0 flex-1 px-2 text-center">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-maroon font-heading text-sm font-bold text-white">
                      {s.n}
                    </div>
                    <p className="mt-4 font-heading text-lg font-semibold text-ink">{s.title}</p>
                    <p className="mt-1 text-sm font-medium text-steel-dark">{s.week}</p>
                    <p className="mt-3 text-sm leading-7 text-body">{s.body}</p>
                  </div>
                  {i < processSteps.length - 1 ? (
                    <div
                      className="mt-5 h-0 w-6 shrink-0 self-start border-t-2 border-dashed border-border sm:w-10 lg:w-14"
                      aria-hidden
                    />
                  ) : null}
                </Fragment>
              ))}
            </div>
          </div>

          <ol className="mt-12 space-y-8 lg:hidden">
            {processSteps.map((s, i) => (
              <li key={s.n} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon font-heading text-sm font-bold text-white">
                    {s.n}
                  </div>
                  {i < processSteps.length - 1 ? (
                    <div className="mt-2 h-full min-h-[2rem] w-0 border-l-2 border-dashed border-border" aria-hidden />
                  ) : null}
                </div>
                <div>
                  <p className="font-heading text-lg font-semibold text-ink">{s.title}</p>
                  <p className="mt-1 text-sm font-medium text-steel-dark">{s.week}</p>
                  <p className="mt-2 text-sm leading-7 text-body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-center font-body text-[0.85rem] text-muted">
            Most projects are live within 3-5 weeks. Timeline varies by complexity and scope.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-off py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            chip="The Outcomes"
            title="What changes when your systems work properly"
          />
          <motion.div
            className="mt-12 grid gap-6 md:grid-cols-2"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {outcomes.map((o) => (
              <Card
                key={o.title}
                hover
                className="flex gap-4 rounded-lg border border-border bg-white p-6"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-maroon-pale text-maroon">
                  <CheckCircle2 className="h-4 w-4" aria-hidden />
                </div>
                <div>
                  <h3 className="font-heading text-base font-semibold text-ink">{o.title}</h3>
                  <p className="mt-2 font-body text-sm font-normal leading-7 text-body">
                    {o.body}
                  </p>
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      <CTABand
        heading="Let us find the right solution for your business"
        body="Book a free strategy call. We will walk through your current operations, identify the highest-impact opportunities for AI and automation, and give you a clear picture of what is possible and what it would take to get there."
      />
    </>
  )
}
