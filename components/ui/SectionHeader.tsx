"use client"

import { motion } from "framer-motion"
import { Chip } from "./Chip"
import { fadeUp } from "@/lib/motion"
import type { ChipVariant, DividerColor } from "@/lib/types"
import type { ReactNode } from "react"

type SectionHeaderProps = {
  chip: string
  chipVariant?: ChipVariant
  title: string
  titleLight?: boolean
  body?: ReactNode
  dividerColor?: DividerColor
  className?: string
}

export function SectionHeader({
  chip,
  chipVariant = "maroon",
  title,
  titleLight = false,
  body,
  dividerColor = "maroon",
  className = "",
}: SectionHeaderProps) {
  const dividerClass =
    dividerColor === "steel" ? "bg-steel-dark" : "bg-maroon"

  return (
    <div className={className}>
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <Chip variant={chipVariant}>{chip}</Chip>
      </motion.div>
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={`text-section mt-4 ${titleLight ? "text-white" : "text-ink"}`}
      >
        {title}
      </motion.h2>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={`mt-4 h-[3px] w-7 rounded-full ${dividerClass}`}
        aria-hidden
      />
      {body ? (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`mt-5 max-w-[640px] text-base font-body font-normal leading-[1.8] ${titleLight ? "text-white/75" : "text-body"}`}
        >
          {body}
        </motion.div>
      ) : null}
    </div>
  )
}
