import { useState } from "react"
import { Dumbbell, ChevronDown, ChevronUp } from "lucide-react"
import ExerciseItem from "./ExerciseItem"
import type { Exercise } from "../../../types/training"
import styles from "./ExerciseList.module.css"

interface ExerciseListProps {
  exercises: Exercise[]
  onViewExercise: (id: string) => void
  className?: string
}

const COLLAPSED_LIMIT = 6

export default function ExerciseList({ exercises, onViewExercise, className = "" }: ExerciseListProps) {
  const [expanded, setExpanded] = useState(false)
  const needsToggle = exercises.length > COLLAPSED_LIMIT
  const visible = needsToggle && !expanded ? exercises.slice(0, COLLAPSED_LIMIT) : exercises

  return (
    <div className={`${styles.panel} ${className}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Ejercicios</h3>
        <span className={styles.subtitle}>Lista de ejercicios del plan actual</span>
      </div>

      <div className={styles.list}>
        {exercises.length === 0 ? (
          <div className={styles.emptyState}>
            <Dumbbell size={32} />
            <span>No hay ejercicios registrados</span>
          </div>
        ) : (
          visible.map((exercise) => (
            <ExerciseItem
              key={exercise.id}
              exercise={exercise}
              onView={onViewExercise}
            />
          ))
        )}
      </div>

      {needsToggle && (
        <button className={styles.toggleBtn} onClick={() => setExpanded(!expanded)}>
          {expanded ? (
            <>Ver menos <ChevronUp size={14} /></>
          ) : (
            <>Ver más <ChevronDown size={14} /></>
          )}
        </button>
      )}
    </div>
  )
}
