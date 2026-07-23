import type { MedicionCorporal } from "../../types/progress"
import styles from "./dashboard.module.css"

interface TrainingProgressProps {
  latest?: MedicionCorporal | null
}

export default function TrainingProgress({ latest }: TrainingProgressProps) {
  const hasData = latest !== null && latest !== undefined
  const percentage = hasData ? 72 : 0
  const sessions = hasData ? 18 : 0
  const hours = hasData ? "14.2h" : "0h"
  const calories = hasData ? 1240 : 0
  const radius = 58
  const stroke = 10
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className={`${styles.card} ${styles.chartCard} ${styles.cardFlex}`}>
      <div className={styles.cardHeader}>
        <div>
          <div className={styles.cardTitle}>Progreso del Entrenamiento</div>
          <div className={styles.cardSubtitle}>Meta mensual</div>
        </div>
        <span className={styles.cardBadge}>{hasData ? `${percentage}%` : "Sin datos"}</span>
      </div>
      {hasData ? (
        <div className={styles.trainingProgress}>
          <div className={styles.circularProgress}>
            <svg viewBox="0 0 140 140" className={styles.circularProgressSvg}>
              <circle
                cx={70}
                cy={70}
                r={radius}
                className={styles.progressBgCircle}
                strokeWidth={stroke}
              />
              <circle
                cx={70}
                cy={70}
                r={radius}
                className={styles.progressCircle}
                strokeWidth={stroke}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
              />
            </svg>
            <div className={styles.progressLabel}>
              <span className={styles.progressPercent}>{percentage}%</span>
              <span className={styles.progressSubLabel}>completado</span>
            </div>
          </div>
          <div className={styles.trainingStats}>
            <div className={styles.tsItem}>
              <div className={styles.tsValue}>{sessions}</div>
              <div className={styles.tsLabel}>Sesiones</div>
            </div>
            <div className={styles.tsItem}>
              <div className={styles.tsValue}>{hours}</div>
              <div className={styles.tsLabel}>Tiempo</div>
            </div>
            <div className={styles.tsItem}>
              <div className={styles.tsValue}>{calories.toLocaleString()}</div>
              <div className={styles.tsLabel}>Calorías</div>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p>No hay datos de entrenamiento</p>
        </div>
      )}
    </div>
  )
}
