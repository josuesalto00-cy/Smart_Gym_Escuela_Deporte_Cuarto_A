import { ArrowRight } from "lucide-react"
import Button from "../../ui/Button"
import TrainingPlanRow from "./TrainingPlanRow"
import TrainingEmptyState from "../modals/TrainingEmptyState"
import type { TrainingPlan, TrainingAction } from "../../../types/training"
import styles from "./RecentTrainingPlans.module.css"

interface RecentTrainingPlansProps {
  plans: TrainingPlan[]
  onViewAll: () => void
  onViewPlan: (id: string) => void
  onAction: (id: string, action: TrainingAction) => void
  className?: string
}

export default function RecentTrainingPlans({ plans, onViewAll, onViewPlan, onAction, className = "" }: RecentTrainingPlansProps) {
  if (plans.length === 0) {
    return (
      <div className={`${styles.panel} ${className}`}>
        <div className={styles.header}>
          <h3 className={styles.title}>Planes Recientes</h3>
        </div>
        <TrainingEmptyState onCreatePlan={onViewAll} />
      </div>
    )
  }

  return (
    <div className={`${styles.panel} ${className}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Planes Recientes</h3>
        <Button variant="ghost" size="sm" onClick={onViewAll}>Ver todas</Button>
      </div>

      <div className={styles.list}>
        {plans.map((plan) => (
          <TrainingPlanRow
            key={plan.id}
            plan={plan}
            onView={onViewPlan}
            onAction={onAction}
          />
        ))}
      </div>

      <Button variant="secondary" fullWidth icon={<ArrowRight size={16} />} onClick={onViewAll}>
        Ver todas las rutinas
      </Button>
    </div>
  )
}
