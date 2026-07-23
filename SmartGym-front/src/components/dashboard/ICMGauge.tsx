import styles from "./dashboard.module.css"

interface ICMGaugeProps {
  value?: number
  min?: number
  max?: number
}

export default function ICMGauge({ value = 22.1, min = 15, max = 40 }: ICMGaugeProps) {
  const clamped = Math.max(min, Math.min(max, value))
  const pct = ((clamped - min) / (max - min)) * 100

  return (
    <div className={styles.imcGauge}>
      <div className={styles.gaugeBar}>
        <div className={styles.gaugeFill} style={{ width: "100%" }} />
        <div className={styles.gaugeThumb} style={{ left: `${pct}%` }} />
      </div>
      <div className={styles.gaugeLabels}>
        <span>Bajo</span>
        <span>Normal</span>
        <span>Sobrepeso</span>
        <span>Obeso</span>
      </div>
    </div>
  )
}
