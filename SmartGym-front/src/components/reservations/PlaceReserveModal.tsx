import { useState } from "react"
import Modal from "../ui/Modal"
import Button from "../ui/Button"
import { useAuth } from "../../contexts/AuthContext"
import { usePersona } from "../../contexts/PersonaContext"
import { reservaService } from "../../services/reservaService"
import type { Place } from "../../types/reservation"
import styles from "./PlaceReserveModal.module.css"

interface PlaceReserveModalProps {
  isOpen: boolean
  onClose: () => void
  place: Place | null
  onReserved?: () => void
}

function toLocalDatetimeString(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  const h = String(date.getHours()).padStart(2, "0")
  const min = String(date.getMinutes()).padStart(2, "0")
  return `${y}-${m}-${d}T${h}:${min}`
}

export default function PlaceReserveModal({ isOpen, onClose, place, onReserved }: PlaceReserveModalProps) {
  const { user } = useAuth()
  const { persona } = usePersona()
  const [fecha, setFecha] = useState(() => toLocalDatetimeString(new Date()))
  const [comentario, setComentario] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async () => {
    if (!place || !persona || !user) return

    setLoading(true)
    setError("")

    try {
      await reservaService.createReservaLugar({
        per_id: persona.perId,
        usu_id: user.id,
        lug_id: Number(place.id),
        res_lug_cantidad: 1,
        res_lug_estado: "PENDIENTE",
        res_lug_fecha_creacion: new Date(fecha).toISOString(),
      })
      setFecha(toLocalDatetimeString(new Date()))
      setComentario("")
      onReserved?.()
      onClose()
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { mensaje?: string } } })?.response?.data?.mensaje || "Error al crear la reserva"
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const footer = (
    <div className={styles.footer}>
      <Button variant="ghost" onClick={onClose}>Cancelar</Button>
      <Button variant="primary" onClick={handleSubmit} disabled={!fecha || loading}>
        {loading ? "Reservando..." : "Reservar"}
      </Button>
    </div>
  )

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Reservar ${place?.nombre ?? ""}`} size="md" footer={footer}>
      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.field}>
        <label className={styles.label}>Espacio</label>
        <div className={styles.placeInfo}>{place?.nombre}</div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Descripción</label>
        <div className={styles.placeInfo}>{place?.descripcion}</div>
      </div>

      {place && place.cuposDisponibles > 0 && (
        <div className={styles.field}>
          <label className={styles.label}>Cupos disponibles</label>
          <div className={styles.placeInfo}>{place.cuposDisponibles} / {place.capacidad}</div>
        </div>
      )}

      <div className={styles.field}>
        <label className={styles.label}>Cantidad de cupos</label>
        <input
          type="number"
          className={styles.input}
          min={1}
          max={1}
          value={1}
          readOnly
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Fecha y hora</label>
        <input
          type="datetime-local"
          className={styles.input}
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Comentario (opcional)</label>
        <textarea
          className={styles.textarea}
          rows={3}
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          placeholder="Algún detalle adicional..."
        />
      </div>
    </Modal>
  )
}
