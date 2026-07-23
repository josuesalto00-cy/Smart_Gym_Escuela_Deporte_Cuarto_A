import { useState, useEffect } from "react"
import { Plus, AlertCircle, RefreshCw } from "lucide-react"
import { StatsRow, WeightChart, BodyMeasurements, TrainingProgress, Timeline } from "../components/dashboard"
import TrazabilidadCreateModal from "../components/dashboard/TrazabilidadCreateModal"
import { useProgress } from "../hooks/useProgress"
import { useTopBar } from "../contexts/TopBarContext"
import Button from "../components/ui/Button"
import styles from "./Progress.module.css"

export default function Progress() {
  const { latest, mediciones, expediente, loading, error, refetch } = useProgress()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const { setTitle } = useTopBar()

  const expId = expediente?.expId ?? 0

  const sorted = [...(mediciones ?? [])].sort(
    (a, b) => new Date(a.traFechaMedicion).getTime() - new Date(b.traFechaMedicion).getTime()
  )
  const selected = sorted[selectedIndex] ?? latest ?? null

  useEffect(() => {
    const now = new Date()
    const dateStr = now.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    setTitle("Mi Progreso", dateStr)
  }, [setTitle])

  return (
    <div className={styles.progressPage}>
      {error && (
        <div className={styles.errorBanner}>
          <AlertCircle size={16} />
          <span>{error}</span>
          <Button variant="ghost" icon={<RefreshCw size={14} />} onClick={refetch}>
            Reintentar
          </Button>
        </div>
      )}
      <div className={styles.progressActions}>
        <Button variant="primary" icon={<Plus size={16} />} onClick={() => setModalOpen(true)}>
          Registrar
        </Button>
      </div>
      <StatsRow latest={selected} />
      <div className={styles.mainGrid}>
        <WeightChart mediciones={mediciones} />
        <BodyMeasurements latest={selected} mediciones={mediciones} />
      </div>
      <div className={styles.bottomRow}>
        <TrainingProgress latest={selected} />
        <Timeline mediciones={mediciones} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
      </div>
      <TrazabilidadCreateModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        expId={expId}
        onCreated={refetch}
      />
    </div>
  )
}