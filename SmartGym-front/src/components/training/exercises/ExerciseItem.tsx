import { Dumbbell } from "lucide-react"
import Badge from "../../ui/Badge"
import Button from "../../ui/Button"
import type { Exercise } from "../../../types/training"
import styles from "./ExerciseItem.module.css"

interface ExerciseItemProps {
  exercise: Exercise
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

export default function ExerciseItem({ exercise, onView, className = "" }: ExerciseItemProps) {
  return (
    <div className={`${styles.item} ${className}`}>
      {exercise.imagenUrl ? (
        <img src={exercise.imagenUrl} alt={exercise.nombre} className={styles.img} />
      ) : (
        <div className={styles.placeholder}>
          <Dumbbell size={20} />
        </div>
      )}
      <div className={styles.info}>
        <span className={styles.name}>{exercise.nombre}</span>
        <span className={styles.details}>{exercise.series} series × {exercise.repeticiones} reps</span>
      </div>
      <Badge variant="primary" size="sm">{MUSCLE_GROUP_LABELS[exercise.grupoMuscular]}</Badge>
      <Button variant="ghost" size="sm" onClick={() => onView(exercise.id)}>Ver</Button>
    </div>
  )
}
