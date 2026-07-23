import styles from "./dashboard.module.css"

interface RingChartProps {
  fat?: number
  muscle?: number
  water?: number
}

export default function RingChart({ fat = 16.8, muscle = 42, water = 55 }: RingChartProps) {
  const radius = 52
  const stroke = 10
  const circumference = 2 * Math.PI * radius
  const total = fat + muscle + water

  const segments = [
    { label: "Grasa", value: fat, pct: (fat / total) * 100, color: "var(--color-primary)" },
    { label: "Músculo", value: muscle, pct: (muscle / total) * 100, color: "var(--color-success)" },
    { label: "Agua", value: water, pct: (water / total) * 100, color: "var(--color-info)" },
  ]

  let accumulated = 0

  return (
    <div className={styles.ringChart}>
      <svg width={130} height={130} className={styles.ringSvg}>
        <circle
          cx={65}
          cy={65}
          r={radius}
          fill="none"
          stroke="var(--color-bg-surface-secondary)"
          strokeWidth={stroke}
        />
        {segments.map((seg) => {
          const dash = (seg.pct / 100) * circumference
          const offset = circumference - (accumulated / 100) * circumference
          accumulated += seg.pct
          return (
            <circle
              key={seg.label}
              cx={65}
              cy={65}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={offset}
              strokeLinecap="butt"
              style={{ transition: "stroke-dasharray 0.8s ease, stroke-dashoffset 0.8s ease" }}
            />
          )
        })}
      </svg>
      <div className={styles.ringLegend}>
        {segments.map((seg) => (
          <div key={seg.label} className={styles.ringLegendItem}>
            <span className={styles.ringLegendDot} style={{ background: seg.color }} />
            <span className={styles.ringLegendLabel}>{seg.label}</span>
            <span className={styles.ringLegendValue}>{seg.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
