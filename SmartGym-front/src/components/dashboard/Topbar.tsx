import { Plus } from "lucide-react"
import styles from "./dashboard.module.css"

interface TopbarProps {
  onRegister?: () => void
}

export default function Topbar({ onRegister }: TopbarProps) {
  const now = new Date()
  const dateStr = now.toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className={styles.topbar}>
      <div>
        <h1 className={styles.pageTitle}>Mi Progreso</h1>
        <p className={styles.dateDisplay}>{dateStr}</p>
      </div>
      <div className={styles.topbarActions}>
        <button className={styles.btnRegister} onClick={onRegister}>
          <Plus size={14} />
          Registrar
        </button>
      </div>
    </div>
  )
}
