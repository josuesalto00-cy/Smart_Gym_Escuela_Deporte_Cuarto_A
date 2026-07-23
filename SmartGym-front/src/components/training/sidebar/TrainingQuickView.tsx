import { Flame, Clock, Calendar, Check, BarChart3 } from "lucide-react"
import Button from "../../ui/Button"
import type { TrainingQuickViewProps } from "../../../types/training"
import styles from "./TrainingQuickView.module.css"

function CircularProgress({ completed, total }: { completed: number; total: number }) {
  const size = 100
  const stroke = 7
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const progress = total > 0 ? completed / total : 0
  const offset = circumference - progress * circumference

  return (
    <div className={styles.circleWrap}>
      <svg width={size} height={size} className={styles.circleSvg}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--color-bg-surface-hover)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--color-primary)" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} className={styles.circleProgress} />
      </svg>
      <div className={styles.circleCenter}>
        <span className={styles.circleValue}>{completed}/{total}</span>
      </div>
    </div>
  )
}

function MetricCard({ icon: Icon, label, value, color }: { icon: typeof Flame; label: string; value: string; color: string }) {
  return (
    <div className={styles.metricCard}>
      <div className={styles.metricIcon} style={{ background: color + "18", color }}>
        <Icon size={14} />
      </div>
      <span className={styles.metricLabel}>{label}</span>
      <span className={styles.metricValue}>{value}</span>
    </div>
  )
}

function SkeletonLoader() {
  return (
    <div className={styles.card}>
      <div className={styles.skHeader}><div className={styles.skLine} style={{ width: 90, height: 14 }} /><div className={styles.skLine} style={{ width: 50, height: 10 }} /></div>
      <div className={styles.skCenter}><div className={styles.skCircle} /></div>
      <div className={styles.metricsRow}>
        <div className={styles.skRow} /><div className={styles.skRow} /><div className={styles.skRow} /><div className={styles.skRow} />
      </div>
    </div>
  )
}

export default function TrainingQuickView({
  completedSessions,
  totalSessions,
  activeCalories,
  trainingTime,
  weeklyProgress,
  nextSession,
  period,
  onPeriodChange,
  onViewStats,
  loading = false,
  className = "",
}: TrainingQuickViewProps) {
  if (loading) return <SkeletonLoader />

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Vista rápida</h3>
        <div className={styles.periodTabs}>
          {(["today", "week", "month"] as const).map((p) => (
            <button key={p} className={`${styles.periodBtn} ${period === p ? styles.periodActive : ""}`} onClick={() => onPeriodChange(p)}>
              {p === "today" ? "Hoy" : p === "week" ? "Semana" : "Mes"}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.circleSection}>
        <CircularProgress completed={completedSessions} total={totalSessions} />
        <span className={styles.circleSub}>{completedSessions} de {totalSessions} sesiones</span>
      </div>

      <div className={styles.metricsRow}>
        <MetricCard icon={Flame} label="Calorías" value={`${activeCalories} kcal`} color="var(--color-warning)" />
        <MetricCard icon={Clock} label="Tiempo" value={trainingTime} color="var(--color-info)" />
        {nextSession && <MetricCard icon={Calendar} label="Próxima" value={nextSession} color="var(--color-success)" />}
        <MetricCard icon={Check} label="Cumplim." value={`${weeklyProgress}%`} color="var(--color-primary)" />
      </div>

      <div className={styles.linearSection}>
        <span className={styles.progressLabel}>Cumplimiento <strong>{weeklyProgress}%</strong></span>
        <div className={styles.linearTrack}>
          <div className={styles.linearFill} style={{ width: `${Math.min(100, weeklyProgress)}%` }} />
        </div>
      </div>

      {onViewStats && (
        <div className={styles.buttonSection}>
          <Button variant="ghost" size="sm" fullWidth icon={<BarChart3 size={14} />} onClick={onViewStats}>
            Ver estadísticas completas
          </Button>
        </div>
      )}
    </div>
  )
}
