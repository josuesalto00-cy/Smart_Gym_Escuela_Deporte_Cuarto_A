import { Dumbbell } from "lucide-react"
import Tooltip from "../../ui/Tooltip"
import type { Exercise } from "../../../types/training"
import styles from "./ExercisePreview.module.css"

interface ExercisePreviewProps {
  exercise: Exercise
  onClick?: (id: string) => void
}

export default function ExercisePreview({ exercise, onClick }: ExercisePreviewProps) {
  return (
    <Tooltip content={exercise.nombre}>
      <div
        className={styles.preview}
        onClick={() => onClick?.(exercise.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onClick?.(exercise.id) }}
      >
        {exercise.imagenUrl ? (
          <img src={exercise.imagenUrl} alt={exercise.nombre} className={styles.img} />
        ) : (
          <div className={styles.placeholder}>
            <Dumbbell size={20} />
          </div>
        )}
        <span className={styles.name}>{exercise.nombre}</span>
      </div>
    </Tooltip>
  )
}
