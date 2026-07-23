import { Calendar } from "lucide-react"
import Button from "../../ui/Button"
import TrainingStatusBadge from "../shared/TrainingStatusBadge"
import type { CalendarDay, CalendarTraining } from "../../../types/training"
import styles from "./TrainingCalendar.module.css"

interface TrainingCalendarProps {
  days: CalendarDay[]
  trainings: CalendarTraining[]
  selectedDate: string
  onSelectDate: (date: string) => void
  onViewFullCalendar: () => void
  className?: string
}

export default function TrainingCalendar({ days, trainings, selectedDate, onSelectDate, onViewFullCalendar, className = "" }: TrainingCalendarProps) {
  return (
    <div className={`${styles.panel} ${className}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Calendario</h3>
      </div>

      <div className={styles.calendarRow}>
        {days.map((day) => (
          <button
            key={day.fecha}
            className={`${styles.dayCell} ${day.fecha === selectedDate ? styles.selected : ""} ${day.tieneEntrenamiento && day.fecha !== selectedDate ? styles.hasTraining : ""}`}
            onClick={() => onSelectDate(day.fecha)}
            aria-label={`${day.diaSemana} ${day.numero}${day.tieneEntrenamiento ? ", con entrenamiento" : ""}`}
            aria-selected={day.fecha === selectedDate}
          >
            <span className={styles.dayLabel}>{day.diaSemana}</span>
            <span className={styles.dayNumber}>{day.numero}</span>
            {day.tieneEntrenamiento && day.fecha !== selectedDate && <span className={styles.dot} />}
          </button>
        ))}
      </div>

      <div className={styles.divider} />

      {trainings.length > 0 && (
        <div className={styles.summary}>
          <span className={styles.summaryItem}>
            <span className={`${styles.summaryDot} ${styles.pending}`} />
            {trainings.filter((t) => t.estado !== "completado").length} pendiente{trainings.filter((t) => t.estado !== "completado").length !== 1 ? "s" : ""}
          </span>
          <span className={styles.summaryItem}>
            <span className={`${styles.summaryDot} ${styles.completed}`} />
            {trainings.filter((t) => t.estado === "completado").length} completado{trainings.filter((t) => t.estado === "completado").length !== 1 ? "s" : ""}
          </span>
        </div>
      )}

      <div className={styles.trainingsList}>
        {trainings.length === 0 ? (
          <div className={styles.emptyDay}>
            <span>Sin entrenamientos programados</span>
          </div>
        ) : (
          trainings.map((training) => (
            <div key={training.id} className={styles.trainingRow}>
              <span className={styles.trainingTime}>{training.hora}</span>
              <div className={styles.trainingInfo}>
                <span className={styles.trainingName}>{training.nombre}</span>
                <span className={styles.trainingDuration}>{training.duracion} min</span>
              </div>
              <TrainingStatusBadge status={training.estado === "completado" ? "finalizado" : training.estado === "pendiente" ? "pendiente" : "activo"} size="sm" />
            </div>
          ))
        )}
      </div>

      <Button variant="secondary" fullWidth icon={<Calendar size={16} />} onClick={onViewFullCalendar}>
        Ver calendario completo
      </Button>
    </div>
  )
}
