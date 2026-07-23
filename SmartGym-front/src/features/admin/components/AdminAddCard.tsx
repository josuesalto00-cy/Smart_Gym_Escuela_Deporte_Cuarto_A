import type { ReactNode } from "react"
import { useNavigate } from "react-router-dom"
import styles from "./AdminAddCard.module.css"

interface AdminAddCardProps {
  title: string
  description: string
  icon: ReactNode
  to: string
}

export default function AdminAddCard({ title, description, icon, to }: AdminAddCardProps) {
  const navigate = useNavigate()

  return (
    <button className={styles.card} onClick={() => navigate(to)}>
      <div className={styles.iconWrap}>{icon}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </button>
  )
}
