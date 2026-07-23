import type { MedicionCorporal } from "../../types/progress"
import styles from "./dashboard.module.css"

export interface TimelineItem {
  date: string
  weight: number
  fat: number
  muscle: number
  heart: number
  active?: boolean
}

interface TimelineProps {
  mediciones?: MedicionCorporal[]
  selectedIndex: number
  onSelect: (index: number) => void
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString("es-ES", { day: "2-digit", month: "short" })
}

function buildItems(mediciones: MedicionCorporal[]): TimelineItem[] {
  if (mediciones.length === 0) return []
  const sorted = [...mediciones].sort((a, b) => new Date(a.traFechaMedicion).getTime() - new Date(b.traFechaMedicion).getTime())
  return sorted.map((m) => ({
    date: formatDate(m.traFechaMedicion),
    weight: m.traPeso,
    fat: m.traPorcentajeGrasa,
    muscle: m.traPorcentajeMusculo,
    heart: m.traFrecuenciaCardiaca,
  }))
}

export default function Timeline({ mediciones = [], selectedIndex, onSelect }: TimelineProps) {
  const items = buildItems(mediciones)
  const hasData = items.length > 0

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <div className={styles.cardTitle}>Historial Semanal</div>
          <div className={styles.cardSubtitle}>Evolución de tus métricas</div>
        </div>
      </div>

      {hasData ? (
        <>
          <div className={styles.timelineDesktop}>
            <div className={`${styles.timelineRow} ${styles.timelineRowHeader}`}>
              <span className={styles.timelineDate}>Fecha</span>
              <span className={styles.timelineItem}>Peso</span>
              <span className={`${styles.timelineItem} ${styles.tlFat}`}>Grasa</span>
              <span className={`${styles.timelineItem} ${styles.tlMuscle}`}>Músculo</span>
              <span />
            </div>
            {items.map((item, i) => (
              <div
                key={`${item.date}-${i}`}
                className={`${styles.timelineRow} ${i === selectedIndex ? styles.timelineRowActive : ""}`}
                onClick={() => onSelect(i)}
              >
                <span className={styles.timelineDate}>{item.date}</span>
                <span className={`${styles.timelineItem} ${i === selectedIndex ? styles.timelineItemActive : ""}`}>
                  {item.weight} kg
                </span>
                <span className={`${styles.timelineItem} ${styles.tlFat}`}>{item.fat}%</span>
                <span className={`${styles.timelineItem} ${styles.tlMuscle}`}>{item.muscle} kg</span>
                <span className={styles.timelineDot} />
              </div>
            ))}
          </div>

          <div className={styles.timelineMobile}>
            {items.map((item, i) => (
              <div
                key={`${item.date}-${i}`}
                className={`${styles.tlCard} ${i === selectedIndex ? styles.tlCardActive : ""}`}
                onClick={() => onSelect(i)}
              >
                <div className={styles.tlCardDate}>{item.date}</div>
                <div className={styles.tlCardMetrics}>
                  <div className={styles.tlCardMetric}>
                    <span className={styles.tlCardLabel}>Peso</span>
                    <span className={styles.tlCardValue}>{item.weight} kg</span>
                  </div>
                  <div className={styles.tlCardMetric}>
                    <span className={styles.tlCardLabel}>Grasa</span>
                    <span className={styles.tlCardValue}>{item.fat}%</span>
                  </div>
                  <div className={styles.tlCardMetric}>
                    <span className={styles.tlCardLabel}>Músculo</span>
                    <span className={styles.tlCardValue}>{item.muscle} kg</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className={styles.emptyState}>
          <p>No hay mediciones en el historial</p>
        </div>
      )}
    </div>
  )
}
