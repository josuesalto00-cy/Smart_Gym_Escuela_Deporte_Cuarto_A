import { type LucideIcon } from "lucide-react"
import Sparkline from "./Sparkline"
import styles from "./dashboard.module.css"

interface StatCardProps {
  label: string
  value: number | string
  unit?: string
  trend?: { value: string; direction: "up" | "down" | "neutral" }
  icon: LucideIcon
  iconColor: "red" | "green" | "blue" | "orange"
  sparkData?: number[]
  delay?: number
}

const iconColorMap = {
  red: styles.statIconRed,
  green: styles.statIconGreen,
  blue: styles.statIconBlue,
  orange: styles.statIconOrange,
}

const trendColorMap = {
  up: styles.trendUp,
  down: styles.trendDown,
  neutral: styles.trendNeutral,
}

export default function StatCard({ label, value, unit, trend, icon: Icon, iconColor, sparkData, delay = 0 }: StatCardProps) {
  return (
    <div className={`${styles.statCard} ${styles.fadeIn} ${delay > 0 ? styles[`fadeInDelay${delay}`] : ""}`}>
      <div className={styles.statHeader}>
        <span className={styles.statLabel}>{label}</span>
        <div className={`${styles.statIcon} ${iconColorMap[iconColor]}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className={styles.statValueRow}>
        <span className={styles.statValue}>{value}</span>
        {unit && <span className={styles.statUnit}>{unit}</span>}
      </div>
      {trend && (
        <span className={`${styles.statTrend} ${trendColorMap[trend.direction]}`}>
          {trend.direction === "up" && "↑"}
          {trend.direction === "down" && "↓"}
          {trend.value}
        </span>
      )}
      {sparkData && sparkData.length > 1 && (
        <div className={styles.statSparkline}>
          <Sparkline data={sparkData} />
        </div>
      )}
    </div>
  )
}
