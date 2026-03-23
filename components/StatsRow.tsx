import type { ReactNode } from "react"

export const HERO_STATS = [
  { value: "24/7", label: "Systems that never sleep" },
  { value: "100%", label: "Custom-built for your business" },
  { value: "0", label: "Lock-in contracts" },
] as const

export function StatsRow({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 border-t border-maroon/25 pt-4 sm:mt-6 sm:pt-5">
      <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">{children}</div>
    </div>
  )
}
