import { useState } from "react"
import { FileText, Dumbbell } from "lucide-react"
import Modal from "../../ui/Modal"
import Button from "../../ui/Button"
import Badge from "../../ui/Badge"
import TrainingStatusBadge from "../shared/TrainingStatusBadge"
import RoutineCard from "../shared/RoutineCard"
import ExerciseItem from "../exercises/ExerciseItem"
import type { TrainingPlan } from "../../../types/training"
import styles from "./TrainingDetailsModal.module.css"

interface TrainingDetailsModalProps {
  isOpen: boolean
  plan: TrainingPlan | null
  onClose: () => void
  onEdit: (id: string) => void
}

const LEVEL_LABELS: Record<string, string> = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
}

export default function TrainingDetailsModal({ isOpen, plan, onClose, onEdit }: TrainingDetailsModalProps) {
  const [expandedRoutines, setExpandedRoutines] = useState<Set<string>>(new Set())

  if (!plan) return null

  const toggleRoutine = (id: string) => {
    setExpandedRoutines((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const footer = (
    <div className={styles.footerActions}>
      <Button variant="ghost" onClick={onClose}>Cerrar</Button>
      <Button variant="primary" size="sm" onClick={() => { onEdit(plan.id); onClose() }}>Editar</Button>
    </div>
  )

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Detalle del Plan" size="lg" footer={footer}>
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>
          <FileText size={16} /> Información General
        </h4>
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
            <span className={styles.fieldValue}>{plan.profesionalResponsable.nombre}</span>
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
          <div className={styles.observationsBlock}>
            <span className={styles.fieldLabel}>Observaciones</span>
            <span className={styles.observations}>{plan.observaciones}</span>
          </div>
        )}
      </div>

      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>
          <Dumbbell size={16} /> Rutinas
          <Badge variant="neutral" size="sm">{plan.rutinas.length}</Badge>
        </h4>
        <div className={styles.routinesList}>
          {plan.rutinas.map((routine) => (
            <div key={routine.id}>
              <RoutineCard routine={routine} onView={toggleRoutine} />
              {expandedRoutines.has(routine.id) && routine.ejercicios.length > 0 && (
                <div className={styles.exercisesExpand}>
                  {routine.ejercicios.map((exercise) => (
                    <ExerciseItem key={exercise.id} exercise={exercise} onView={() => {}} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Modal>
  )
}
