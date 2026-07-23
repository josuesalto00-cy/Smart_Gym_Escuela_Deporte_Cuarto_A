import type { MedicionCorporal } from "../../types/progress"
import styles from "./dashboard.module.css"

interface Measurement {
  name: string
  value: number
  unit: string
  fillWidth: number
  fillClass: string
  change: string
  changeGood?: boolean
}

interface BodyMeasurementsProps {
  latest?: MedicionCorporal | null
  mediciones?: MedicionCorporal[]
}

function buildMeasurements(latest: MedicionCorporal | null, mediciones: MedicionCorporal[]): Measurement[] {
  if (!latest) {
    return []
  }

  const prev = mediciones.length > 1 ? mediciones[mediciones.length - 2] : null

  const items: { label: string; value: number; prevValue: number | null; fillClass: string; isInverse: boolean }[] = [
    { label: "Perímetro abdominal", value: latest.traPerimetroAbdominal, prevValue: prev?.traPerimetroAbdominal ?? null, fillClass: "fillChest", isInverse: false },
    { label: "Perímetro cadera", value: latest.traPerimetroCadera, prevValue: prev?.traPerimetroCadera ?? null, fillClass: "fillWaist", isInverse: true },
  ]

  return items.map((item) => {
    const diff = prev ? +(item.value - (item.prevValue ?? item.value)).toFixed(1) : 0
    const good = item.isInverse ? diff < 0 : diff > 0
    const changeText = prev ? (diff === 0 ? "0" : `${diff > 0 ? "+" : ""}${diff} cm`) : "—"
    const fillWidth = Math.min(100, Math.round((item.value / 120) * 100))

    return {
      name: item.label,
      value: item.value,
      unit: "cm",
      fillWidth,
      fillClass: item.fillClass,
      change: changeText,
      changeGood: good,
    }
  })
}

const fillClassMap: Record<string, string> = {
  fillChest: styles.fillChest,
  fillWaist: styles.fillWaist,
  fillArm: styles.fillArm,
  fillThigh: styles.fillThigh,
  fillCalf: styles.fillCalf,
}

export default function BodyMeasurements({ latest, mediciones = [] }: BodyMeasurementsProps) {
  const measurements = buildMeasurements(latest ?? null, mediciones)
  const hasData = measurements.length > 0

  return (
    <div className={`${styles.card} ${styles.chartCard}`}>
      <div className={styles.cardHeader}>
        <div>
          <div className={styles.cardTitle}>Medidas Corporales</div>
          <div className={styles.cardSubtitle}>Progreso por zona</div>
        </div>
        <span className={styles.cardBadge}>{hasData ? "API" : "Sin datos"}</span>
      </div>
      {hasData ? (
        <div className={styles.bodyMeasurements}>
          {measurements.map((m) => (
            <div key={m.name} className={styles.measurementRow}>
              <span className={styles.measurementName}>{m.name}</span>
              <div className={styles.measurementBar}>
                <div
                  className={`${styles.measurementFill} ${fillClassMap[m.fillClass] || ""}`}
                  style={{ width: `${m.fillWidth}%` }}
                />
              </div>
              <span className={styles.measurementValue}>
                {m.value} {m.unit}
              </span>
              <span
                className={`${styles.measurementChange} ${m.changeGood ? styles.changeGood : styles.changeBad}`}
              >
                {m.change}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p>No hay medidas corporales registradas</p>
        </div>
      )}
    </div>
  )
}
