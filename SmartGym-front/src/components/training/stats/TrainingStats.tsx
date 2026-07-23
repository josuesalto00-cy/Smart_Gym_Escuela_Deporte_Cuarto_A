import { Dumbbell, Users, CalendarCheck, AlertTriangle, TrendingUp } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import Tooltip from "../../ui/Tooltip"
import type { TrainingStatsData } from "../../../types/training"
import styles from "./TrainingStats.module.css"

interface TrainingStatsProps {
  stats: TrainingStatsData
  className?: string
}

interface StatItemProps {
  icon: LucideIcon
  value: string | number
  label: string
  color: string
  trend?: string
  tooltip?: string
}

function StatItem({ icon: Icon, value, label, color, trend, tooltip }: StatItemProps) {
  const content = (
    <div className={styles.statCard}>
      <div className={styles.iconWrapper} style={{ background: color + "18", color }}>
        <Icon size={20} />
      </div>
      <div className={styles.text}>
        <div className={styles.value}>{value}</div>
        <div className={styles.label}>{label}</div>
        {trend && <div className={styles.trend}>{trend}</div>}
      </div>
    </div>
  )

  if (tooltip) {
    return <Tooltip content={tooltip}>{content}</Tooltip>
  }
  return content
}

export default function TrainingStats({ stats, className = "" }: TrainingStatsProps) {
  return (
    <div className={`${styles.grid} ${className}`}>
      <StatItem
        icon={Dumbbell}
        value={stats.rutinasActivas}
        label="Rutinas activas"
        color="var(--color-primary)"
        trend={stats.rutinasActivasTrend}
      />
      <StatItem
        icon={Users}
        value={stats.clientesEnSeguimiento}
        label="Clientes en seguimiento"
        color="var(--color-info)"
        trend={stats.clientesNuevos}
      />
      <StatItem
        icon={CalendarCheck}
        value={stats.sesionesProgramadas}
        label="Sesiones programadas"
        color="var(--color-success)"
        tooltip={stats.sesionesLabel}
      />
      <StatItem
        icon={AlertTriangle}
        value={stats.clientesConLesiones}
        label="Clientes con lesiones"
        color="var(--color-warning)"
        tooltip={stats.requierenAtencion}
      />
      <StatItem
        icon={TrendingUp}
        value={`${stats.cumplimientoPromedio}%`}
        label="Cumplimiento promedio"
        color="var(--color-info)"
        tooltip={stats.cumplimientoLabel}
      />
    </div>
  )
}
