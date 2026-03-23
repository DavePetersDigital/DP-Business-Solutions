import type { Metadata } from "next"
import { ServicesContent } from "@/components/pages/ServicesContent"

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore custom AI, automation, integrations, conversational agents, and reporting solutions built around your business.",
}

export default function ServicesPage() {
  return <ServicesContent />
}
