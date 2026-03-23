import type { Metadata } from "next"
import { ContactContent } from "@/components/pages/ContactContent"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Book a free strategy call with DP Business Solutions. Honest advice, fast response, and no obligation.",
}

export default function ContactPage() {
  return <ContactContent />
}
