import { Dumbbell, ArrowRight, Sparkles } from "lucide-react"
import Button from "../../ui/Button"
import styles from "./TrainingEmptyState.module.css"

interface TrainingEmptyStateProps {
  onCreatePlan: () => void
}

export default function TrainingEmptyState({ onCreatePlan }: TrainingEmptyStateProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.illustration}>
        <div className={styles.circleOuter}>
          <div className={styles.circleMiddle}>
            <div className={styles.circleInner}>
              <Dumbbell size={40} strokeWidth={1.5} />
            </div>
          </div>
        </div>
        <div className={styles.sparkle1}><Sparkles size={16} /></div>
        <div className={styles.sparkle2}><Sparkles size={12} /></div>
        <div className={styles.sparkle3}><Sparkles size={14} /></div>
      </div>

      <h3 className={styles.title}>Sin planes de entrenamiento</h3>
      <p className={styles.description}>
        Aún no tienes un plan de entrenamiento creado. Diseña uno personalizado o deja que nuestra IA genere el plan perfecto para ti.
      </p>

      <Button variant="primary" icon={<ArrowRight size={16} />} onClick={onCreatePlan}>
        Crear Plan
      </Button>
    </div>
  )
}
