"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

type CardProps = {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: "easeOut" },
        },
      }}
      whileHover={
        hover
          ? { y: -2, transition: { duration: 0.2 } }
          : undefined
      }
      className={
        hover
          ? `${className} transition-shadow duration-200 hover:shadow-md`.trim()
          : className
      }
    >
      {children}
    </motion.div>
  )
}
