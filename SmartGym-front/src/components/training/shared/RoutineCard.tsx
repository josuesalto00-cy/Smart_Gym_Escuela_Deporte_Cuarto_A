import { Calendar } from "lucide-react"
import Badge from "../../ui/Badge"
import Button from "../../ui/Button"
import type { Routine } from "../../../types/training"
import styles from "./RoutineCard.module.css"

interface RoutineCardProps {
  routine: Routine
  onView: (id: string) => void
  className?: string
}

const MUSCLE_GROUP_LABELS: Record<string, string> = {
  pecho: "Pecho",
  espalda: "Espalda",
  piernas: "Piernas",
  hombros: "Hombros",
  brazos: "Brazos",
  abdomen: "Abdomen",
  gluteos: "Glúteos",
  full_body: "Full Body",
  cardio: "Cardio",
}

export default function RoutineCard({ routine, onView, className = "" }: RoutineCardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.topRow}>
        <span className={styles.name}>{routine.nombre}</span>
        <Badge variant="primary" size="sm">{MUSCLE_GROUP_LABELS[routine.grupoMuscular]}</Badge>
      </div>
      <div className={styles.bottomRow}>
        <span className={styles.day}>
          <Calendar size={12} /> {routine.dia.charAt(0).toUpperCase() + routine.dia.slice(1)}
        </span>
        {routine.observaciones && (
          <span className={styles.observations}>{routine.observaciones}</span>
        )}
        <Button variant="ghost" size="sm" onClick={() => onView(routine.id)}>Ver</Button>
      </div>
    </div>
  )
}
