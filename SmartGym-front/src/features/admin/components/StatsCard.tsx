import styles from "./StatsCard.module.css"

interface StatsCardProps {
  label: string
  value: string | number
  icon: React.ReactNode
  trend?: { value: number; positive: boolean }
  color?: "primary" | "success" | "warning" | "info"
}

export default function StatsCard({ label, value, icon, trend, color = "primary" }: StatsCardProps) {
  return (
    <div className={`${styles.card} ${styles[color]}`}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        <span className={styles.iconWrap}>{icon}</span>
      </div>
      <div className={styles.value}>{value}</div>
      {trend && (
        <div className={`${styles.trend} ${trend.positive ? styles.trendUp : styles.trendDown}`}>
          {trend.positive ? "↑" : "↓"} {trend.value}%
        </div>
      )}
    </div>
  )
}
