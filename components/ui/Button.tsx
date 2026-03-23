import Link from "next/link"
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react"
import type { ButtonVariant } from "@/lib/types"

const base =
  "inline-flex items-center justify-center text-center font-body font-bold uppercase tracking-wide transition-all duration-200 rounded-md py-3 px-6 text-btn min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-maroon text-white hover:bg-maroon-mid hover:scale-[1.02] shadow-sm",
  secondary:
    "border-2 border-maroon text-maroon bg-transparent hover:bg-maroon hover:text-white",
  white: "bg-white text-maroon hover:bg-off shadow-sm hover:scale-[1.02]",
  "ghost-lt":
    "border-2 border-white text-white bg-transparent hover:bg-white/10",
}

type ButtonProps = {
  variant?: ButtonVariant
  size?: "default" | "sm"
  href?: string
  children: ReactNode
  className?: string
  onClick?: MouseEventHandler<HTMLElement>
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "onClick">

const sizeSm = "py-2 px-4 text-[0.75rem] min-h-[40px]"

export function Button({
  variant = "primary",
  size = "default",
  href,
  children,
  className = "",
  type = "button",
  onClick,
  ...props
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${size === "sm" ? sizeSm : ""} ${className}`.trim()

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  )
}
