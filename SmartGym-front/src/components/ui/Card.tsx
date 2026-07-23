import type { ReactNode } from "react"
import styles from "./Card.module.css"

interface CardProps {
  variant?: "default" | "highlighted" | "flat"
  padding?: "sm" | "md" | "lg"
  header?: ReactNode
  footer?: ReactNode
  onClick?: () => void
  className?: string
  children: ReactNode
}

export default function Card({
  variant = "default",
  padding = "md",
  header,
  footer,
  onClick,
  className = "",
  children,
}: CardProps) {
  return (
    <div
      className={`${styles.card} ${styles[variant]} ${styles[`pad-${padding}`]} ${onClick ? styles.clickable : ""} ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {header && <div className={styles.header}>{header}</div>}
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  )
}
