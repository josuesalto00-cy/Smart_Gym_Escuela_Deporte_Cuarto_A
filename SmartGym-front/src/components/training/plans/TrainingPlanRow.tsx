import { useState } from "react"
import { MoreVertical } from "lucide-react"
import Avatar from "../../ui/Avatar"
import TrainingStatusBadge from "../shared/TrainingStatusBadge"
import TrainingActionMenu from "../shared/TrainingActionMenu"
import type { TrainingPlan, TrainingAction } from "../../../types/training"
import styles from "./TrainingPlanRow.module.css"

interface TrainingPlanRowProps {
  plan: TrainingPlan
  onView: (id: string) => void
  onAction: (id: string, action: TrainingAction) => void
}

const LEVEL_LABELS: Record<string, string> = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
}

export default function TrainingPlanRow({ plan, onView, onAction }: TrainingPlanRowProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className={styles.row}>
      <div className={styles.leftSection}>
        <Avatar name={plan.usuario.nombre} size="sm" src={plan.usuario.avatar} />
        <div className={styles.info}>
          <span className={styles.planName}>{plan.nombre}</span>
          <span className={styles.userName}>{plan.usuario.nombre}</span>
        </div>
      </div>

      <div className={styles.centerSection}>
        <span className={styles.level}>{LEVEL_LABELS[plan.nivel]}</span>
        <span className={styles.date}>{plan.fechaFin}</span>
      </div>

      <div className={styles.rightSection}>
        <TrainingStatusBadge status={plan.estado} size="sm" />
        <div className={styles.menuWrapper}>
          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={`Acciones para ${plan.nombre}`}
            aria-haspopup="true"
            aria-expanded={menuOpen}
          >
            <MoreVertical size={16} />
          </button>
          <TrainingActionMenu
            isOpen={menuOpen}
            onClose={() => setMenuOpen(false)}
            onSelect={(action) => {
              if (action === "ver") onView(plan.id)
              else onAction(plan.id, action)
            }}
          />
        </div>
      </div>
    </div>
  )
}
