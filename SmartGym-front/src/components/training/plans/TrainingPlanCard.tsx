import { Dumbbell } from "lucide-react"
import Badge from "../../ui/Badge"
import Avatar from "../../ui/Avatar"
import TrainingStatusBadge from "../shared/TrainingStatusBadge"
import type { TrainingPlan } from "../../../types/training"
import styles from "./TrainingPlanCard.module.css"

interface TrainingPlanCardProps {
  plan: TrainingPlan
  className?: string
}

const LEVEL_LABELS: Record<string, string> = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
}

const GOAL_LABELS: Record<string, string> = {
  fuerza: "Fuerza",
  resistencia: "Resistencia",
  perdida_peso: "Pérdida de peso",
  tonificacion: "Tonificación",
  flexibilidad: "Flexibilidad",
  rehabilitacion: "Rehabilitación",
}

export default function TrainingPlanCard({ plan, className = "" }: TrainingPlanCardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <Dumbbell size={22} />
        </div>
        <div className={styles.headerInfo}>
          <span className={styles.planName}>{plan.nombre}</span>
          <span className={styles.goal}>{GOAL_LABELS[plan.objetivo]}</span>
        </div>
      </div>

      <div className={styles.fieldGrid}>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Nivel</span>
          <Badge variant="neutral" size="sm">{LEVEL_LABELS[plan.nivel]}</Badge>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Estado</span>
          <TrainingStatusBadge status={plan.estado} size="sm" />
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Duración</span>
          <span className={styles.fieldValue}>{plan.duracion} semanas</span>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Origen</span>
          <Badge variant={plan.origen === "ia" ? "info" : "primary"} size="sm">
            {plan.origen === "ia" ? "IA" : "Profesional"}
          </Badge>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Profesional</span>
          <div className={styles.professional}>
            <Avatar name={plan.profesionalResponsable.nombre} size="xs" src={plan.profesionalResponsable.avatar} />
            <span className={styles.fieldValue}>{plan.profesionalResponsable.nombre}</span>
          </div>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Fecha Inicio</span>
          <span className={styles.fieldValue}>{plan.fechaInicio}</span>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Fecha Fin</span>
          <span className={styles.fieldValue}>{plan.fechaFin}</span>
        </div>
      </div>

      {plan.observaciones && (
        <div className={styles.observationsSection}>
          <span className={styles.fieldLabel}>Observaciones</span>
          <div className={styles.observations}>{plan.observaciones}</div>
        </div>
      )}
    </div>
  )
}
