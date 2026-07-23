import { Clock, Dumbbell, MapPin, Calendar, ArrowRight } from "lucide-react"
import Avatar from "../../ui/Avatar"
import Button from "../../ui/Button"
import ExercisePreview from "../exercises/ExercisePreview"
import type { UpcomingSession } from "../../../types/training"
import styles from "./UpcomingTraining.module.css"

interface UpcomingTrainingProps {
  session: UpcomingSession | null
  onViewFullSession: () => void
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

export default function UpcomingTraining({ session, onViewFullSession, className = "" }: UpcomingTrainingProps) {
  if (!session) {
    return (
      <div className={`${styles.panel} ${className}`}>
        <div className={styles.header}>
          <h3 className={styles.title}>Próxima Sesión</h3>
        </div>
        <div className={styles.emptyState}>
          <Calendar size={32} />
          <span className={styles.emptyText}>No hay sesiones programadas</span>
          <span className={styles.emptySubtext}>Revisa tu calendario para ver próximas sesiones</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.panel} ${className}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Próxima Sesión</h3>
      </div>

      <div className={styles.sessionInfo}>
        <Avatar name={session.usuario.nombre} size="lg" src={session.usuario.avatar} />
        <div className={styles.sessionText}>
          <span className={styles.userName}>{session.usuario.nombre}</span>
          <span className={styles.trainingName}>{session.nombreEntrenamiento}</span>
        </div>
      </div>

      <div className={styles.details}>
        <span className={styles.detail}>
          <Clock size={16} /> {session.duracion} min
        </span>
        <span className={styles.detail}>
          <Dumbbell size={16} /> {MUSCLE_GROUP_LABELS[session.grupoMuscular]}
        </span>
        <span className={styles.detail}>
          <MapPin size={16} /> {session.ubicacion}
        </span>
        <span className={styles.detail}>
          <Calendar size={16} /> {session.hora}
        </span>
      </div>

      {session.ejercicios.length > 0 && (
        <>
          <span className={styles.exercisesTitle}>Ejercicios</span>
          <div className={styles.exercisesList}>
            {session.ejercicios.map((exercise) => (
              <ExercisePreview key={exercise.id} exercise={exercise} />
            ))}
          </div>
        </>
      )}

      <Button variant="primary" fullWidth icon={<ArrowRight size={16} />} onClick={onViewFullSession}>
        Ver sesión completa
      </Button>
    </div>
  )
}
