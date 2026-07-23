import type { ReactNode } from "react"
import styles from "./Badge.module.css"

interface BadgeProps {
  variant: "success" | "warning" | "error" | "info" | "neutral" | "primary"
  size?: "sm" | "md"
  dot?: boolean
  children: ReactNode
}

export default function Badge({ variant, size = "md", dot = false, children }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]} ${styles[size]}`}>
      {dot && <span className={styles.dot} />}
      {children}
    </span>
  )
}
