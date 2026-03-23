import type { Metadata } from "next"
import { AboutContent } from "@/components/pages/AboutContent"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn why DP Business Solutions partners with Brisbane SMBs to build AI and automation systems that transform how you operate and grow.",
}

export default function AboutPage() {
  return <AboutContent />
}
