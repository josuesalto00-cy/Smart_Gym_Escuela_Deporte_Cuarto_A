import type { ReactNode } from "react"
import styles from "./FormSection.module.css"

interface FormSectionProps {
  title: string
  description?: string
  children: ReactNode
}

export default function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  )
}
