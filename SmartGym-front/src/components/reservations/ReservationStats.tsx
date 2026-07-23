import { CalendarDays, CalendarCheck, MapPin, TrendingUp } from "lucide-react"
import Tooltip from "../ui/Tooltip"
import type { ReservationStatsData } from "../../types/reservation"
import styles from "./ReservationStats.module.css"

interface ReservationStatsProps {
  stats: ReservationStatsData
  className?: string
}

interface StatItemProps {
  icon: typeof CalendarDays
  value: string | number
  label: string
  color: string
  tooltip?: string
}

function StatItem({ icon: Icon, value, label, color, tooltip }: StatItemProps) {
  const card = (
    <div className={styles.statCard}>
      <div className={styles.iconWrapper} style={{ background: color + "18", color }}>
        <Icon size={20} />
      </div>
      <div className={styles.text}>
        <div className={styles.value}>{value}</div>
        <div className={styles.label}>{label}</div>
      </div>
    </div>
  )

  if (tooltip) {
    return (
      <Tooltip content={tooltip}>
        <div className={styles.statCard}>
          <div className={styles.iconWrapper} style={{ background: color + "18", color }}>
            <Icon size={20} />
          </div>
          <div className={styles.text}>
            <div className={styles.value}>{value}</div>
            <div className={styles.label}>{label}</div>
          </div>
        </div>
      </Tooltip>
    )
  }
  return card
}

export default function ReservationStats({ stats, className = "" }: ReservationStatsProps) {
  return (
    <div className={`${styles.grid} ${className}`}>
      <StatItem icon={CalendarDays} value={stats.total} label={stats.totalLabel} color="var(--color-primary)" tooltip={stats.totalTooltip} />
      <StatItem icon={CalendarCheck} value={stats.hoy} label={stats.hoyLabel} color="var(--color-info)" />
      <StatItem icon={MapPin} value={stats.cuposDisponibles} label={stats.cuposLabel} color="var(--color-success)" />
      <StatItem icon={TrendingUp} value={`${stats.asistencia}%`} label={stats.asistenciaLabel} color="var(--color-warning)" />
    </div>
  )
}
