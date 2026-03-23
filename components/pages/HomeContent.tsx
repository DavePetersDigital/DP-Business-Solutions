"use client"

import { motion } from "framer-motion"
import {
  BarChart2,
  Cpu,
  Link2,
  MessageSquare,
  Users,
  Workflow,
} from "lucide-react"
import { HeroHome } from "@/components/HeroHome"
import { CTABand } from "@/components/CTABand"
import { Card } from "@/components/ui/Card"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { stagger } from "@/lib/motion"

const problems = [
  {
    title: "Opportunities missed after hours",
    body:
      "Your best prospects do not always reach out during business hours. Without a system that responds instantly at 11pm on a Tuesday, those enquiries become your competitor's clients.",
  },
  {
    title: "Slow response loses the deal",
    body:
      "Responding to an enquiry within 5 minutes is 9x more effective than responding an hour later. Most businesses cannot come close to that without automation.",
  },
  {
    title: "Admin is eating your growth time",
    body:
      "Every hour your team spends on repetitive tasks - data entry, follow-up emails, scheduling, reporting - is an hour not spent on work that actually moves the needle.",
  },
  {
    title: "Follow-up is inconsistent",
    body:
      "A prospect shows interest. You mean to follow up. Life gets busy. Three weeks later they have signed with someone else. Inconsistent follow-up is one of the biggest sources of lost revenue for SMBs.",
  },
  {
    title: "Your tools do not talk to each other",
    body:
      "Most businesses run five or six platforms that do not integrate. The result is duplicated effort, information silos, and decisions made on incomplete data.",
  },
  {
    title: "Scaling means hiring, not growing",
    body:
      "Without automation, every stage of growth requires more headcount. The right AI and automation systems let you scale output without scaling costs at the same rate.",
  },
]

const steps = [
  {
    n: "1",
    title: "Understand",
    body:
      "We start by learning your business deeply - your processes, your customers, your goals, and where the biggest friction points are. Strategy before solution.",
  },
  {
    n: "2",
    title: "Design",
    body:
      "We map out exactly what needs to be built and present it clearly before writing a line of code. You review and approve everything upfront.",
  },
  {
    n: "3",
    title: "Build and Integrate",
    body:
      "We build your custom solution and integrate it with the tools you already use. Thorough testing before anything touches a live customer.",
  },
  {
    n: "4",
    title: "Optimise and Grow",
    body:
      "We stay involved after launch - monitoring performance, refining based on real data, and expanding the system as your business grows.",
  },
]

const solutions = [
  {
    icon: Workflow,
    title: "Process Automation",
    body:
      "Map, digitise, and automate your repetitive business processes - from customer onboarding to internal approvals to data management. Free your team for higher-value work.",
  },
  {
    icon: MessageSquare,
    title: "Conversational AI",
    body:
      "Deploy intelligent AI voice and chat agents trained on your business. They answer questions, handle enquiries, and take action around the clock.",
  },
  {
    icon: Users,
    title: "Lead Management Systems",
    body:
      "End-to-end systems that capture, respond to, qualify, nurture, and convert leads automatically. No opportunity ever falls through the cracks.",
  },
  {
    icon: BarChart2,
    title: "Reporting and Analytics Automation",
    body:
      "Connect your data sources, automate your reporting, and get real-time visibility across your business without the manual effort.",
  },
  {
    icon: Link2,
    title: "Systems and CRM Integration",
    body:
      "Connect your CRM, communication platforms, project management tools, and more into a single coherent operational system.",
  },
  {
    icon: Cpu,
    title: "Custom AI Solutions",
    body:
      "If you have a challenge that standard tools do not solve, we design and build a custom AI solution from the ground up.",
  },
]

export function HomeContent() {
  return (
    <>
      <HeroHome />

      <section className="border-y border-border bg-off py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            chip="The Real Cost of Doing Nothing"
            title="Every day without the right systems is costing you more than you think"
            body="It is not always obvious. But the leads that do not get followed up, the admin that eats your afternoon, the opportunities that slip through after hours - they add up. Fast."
          />
          <motion.div
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {problems.map((c) => (
              <Card
                key={c.title}
                hover
                className="rounded-lg border border-border bg-white p-6 shadow-sm border-t-4 border-t-maroon"
              >
                <h3 className="font-heading text-[0.97rem] font-semibold text-ink">
                  {c.title}
                </h3>
                <p className="mt-3 font-body text-[0.88rem] font-normal leading-7 text-body">
                  {c.body}
                </p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            chip="Our Approach"
            chipVariant="steel"
            title="We do not sell software. We build solutions."
            dividerColor="steel"
            body="There is a meaningful difference between a tool and a system. We build the whole thing - designed, integrated, trained, and optimised for your specific business."
          />
          <motion.div
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {steps.map((s) => (
              <Card
                key={s.n}
                hover
                className="rounded-lg border border-border bg-off p-6 transition-colors hover:border-maroon"
              >
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-maroon font-body text-sm font-bold text-white">
                  {s.n}
                </div>
                <h3 className="font-heading text-card-title text-ink">{s.title}</h3>
                <p className="mt-3 font-body text-sm font-normal leading-7 text-body">
                  {s.body}
                </p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="border-y border-border bg-off py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            chip="Our Solutions"
            title="AI and automation across every part of your business"
            body="We are not limited to one type of solution. If a process is repetitive, time-consuming, or error-prone - there is almost certainly a smarter way."
          />
          <motion.div
            className="mt-12 grid gap-6 lg:grid-cols-3"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {solutions.map(({ icon: Icon, title, body }) => (
              <Card
                key={title}
                hover
                className="rounded-lg border border-border bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-steel-pale p-2.5 text-steel-dark">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mb-2 font-heading text-base font-semibold text-ink">
                  {title}
                </h3>
                <p className="font-body text-[0.875rem] font-normal leading-7 text-body">
                  {body}
                </p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[11fr_9fr] lg:gap-16 lg:px-8">
          <div>
            <SectionHeader
              chip="Why Us"
              title="A partner, not a vendor"
            />
            <div className="mt-8 space-y-5 text-base font-normal leading-[1.8] text-body">
              <p>
                We started DP Business Solutions because we believe small and medium businesses are
                the backbone of the economy - and that their owners are some of the most driven,
                resourceful people in the world. They deserve technology that actually works for them.
              </p>
              <p>
                That means we do not turn up with a product and hope it fits. We learn your business
                first. We understand your customers, your processes, your goals. Then we build a
                solution specifically around that understanding.
              </p>
              <p>
                The result is an AI or automation system that feels like it was always part of your
                business - because it was designed to be.
              </p>
            </div>
          </div>
          <div>
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-off p-5 border-l-4 border-l-maroon">
                <h3 className="font-heading text-card-title text-ink">
                  Brisbane-based. Business-focused.
                </h3>
                <p className="mt-2 font-body text-sm font-normal leading-7 text-body">
                  We are local, we are available, and we understand the Australian SMB market. No
                  offshore handoffs, no account managers who do not know your name.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-off p-5 border-l-4 border-l-maroon">
                <h3 className="font-heading text-card-title text-ink">We stay involved.</h3>
                <p className="mt-2 font-body text-sm font-normal leading-7 text-body">
                  Our work does not stop at launch. We monitor, optimise, and evolve your systems as
                  your business grows. A long-term partner, not a one-off build.
                </p>
              </div>
              <div className="mt-4 rounded-lg border-l-4 border-l-maroon bg-ink p-5">
                <p className="accent-text text-[1.1rem] font-semibold leading-relaxed text-maroon-pale">
                  &ldquo;Technology, implemented the right way, does not just improve a business - it
                  transforms it. It is the bridge that unlocks the potential that was always
                  there.&rdquo;
                </p>
                <p className="mt-3 font-body text-[0.8rem] text-muted">- DP Business Solutions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}
