import { useState, type ReactNode } from "react"
import styles from "./Tooltip.module.css"

interface TooltipProps {
  content: string
  position?: "top" | "bottom" | "left" | "right"
  children: ReactNode
}

export default function Tooltip({ content, position = "top", children }: TooltipProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div
      className={styles.wrapper}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div className={`${styles.tooltip} ${styles[position]}`}>{content}</div>
      )}
    </div>
  )
}
