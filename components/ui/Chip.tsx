import type { ChipVariant } from "@/lib/types"
import type { ReactNode } from "react"

const variants: Record<ChipVariant, string> = {
  maroon:
    "text-maroon bg-maroon-pale border border-maroon/15",
  steel:
    "text-steel-dark bg-steel-pale border border-steel/20",
  white:
    "text-white bg-white/10 border border-white/20",
}

type ChipProps = {
  variant?: ChipVariant
  children: ReactNode
  className?: string
  compact?: boolean
}

export function Chip({
  variant = "maroon",
  children,
  className = "",
  compact = false,
}: ChipProps) {
  const padding = compact ? "px-2 py-0.5 text-[0.62rem]" : "px-3 py-1 text-[0.7rem]"
  return (
    <span
      className={`inline-flex items-center rounded-full font-body font-bold uppercase tracking-[0.12em] ${padding} ${variants[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  )
}
