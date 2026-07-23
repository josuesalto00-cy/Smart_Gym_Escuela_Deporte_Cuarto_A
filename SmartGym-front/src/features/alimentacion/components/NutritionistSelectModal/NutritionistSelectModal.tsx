import { useState, useEffect } from "react"
import { User } from "lucide-react"
import Modal from "../../../../components/ui/Modal"
import Button from "../../../../components/ui/Button"
import { personaService } from "../../../../services/personaService"
import { reservaService } from "../../../../services/reservaService"
import { useAuth } from "../../../../contexts/AuthContext"
import type { ProfesionalMedicoResponse } from "../../../../types/reservation"
import type { PersonaResponse } from "../../../../services/personaService"
import "./NutritionistSelectModal.css"

interface NutritionistOption {
  id: string
  nombre: string
  especialidad: string
  perId: number
}

interface NutritionistSelectModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

const DURACION_OPTIONS: { value: number; label: string }[] = [
  { value: 30, label: "30 minutos" },
  { value: 45, label: "45 minutos" },
  { value: 60, label: "1 hora" },
  { value: 90, label: "1 hora y media" },
]

function calculateEndTime(horaInicio: string, duracionMin: number): string {
  const [h, m] = horaInicio.split(":").map(Number)
  const totalMinutes = h * 60 + m + duracionMin
  const endH = Math.floor(totalMinutes / 60) % 24
  const endM = totalMinutes % 60
  return `${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}`
}

export default function NutritionistSelectModal({
  isOpen,
  onClose,
  onConfirm,
}: NutritionistSelectModalProps) {
  const { user } = useAuth()
  const [nutricionistas, setNutricionistas] = useState<NutritionistOption[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const [fecha, setFecha] = useState("")
  const [horaInicio, setHoraInicio] = useState("08:00")
  const [duracion, setDuracion] = useState(60)
  const [comentario, setComentario] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [submitSuccess, setSubmitSuccess] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const fetchNutricionistas = async () => {
      setLoading(true)
      setError("")
      setSelectedId(null)
      setFecha("")
      setHoraInicio("08:00")
      setDuracion(60)
      setComentario("")
      setSubmitError("")
      setSubmitSuccess(false)

      try {
        const { data: medicos } = await personaService.getProfesionalesByEspecialidad("NUTRICIONISTA")

        const opciones = await Promise.all(
          medicos.map(async (m: ProfesionalMedicoResponse) => {
            let nombre = `Nutricionista #${m.medUsuId}`
            try {
              const { data: persona } = await personaService.getPersonaById(m.perId)
              nombre = `${(persona as PersonaResponse).perNombres} ${(persona as PersonaResponse).perApellidos}`
            } catch {
              // keep fallback
            }
            return {
              id: String(m.medUsuId),
              nombre,
              especialidad: m.medEspecialidad,
              perId: m.perId,
            }
          })
        )

        setNutricionistas(opciones)
      } catch {
        setError("Error al cargar los nutricionistas")
      } finally {
        setLoading(false)
      }
    }

    fetchNutricionistas()
  }, [isOpen])

  const selected = nutricionistas.find((n) => n.id === selectedId)
  const horaFin = calculateEndTime(horaInicio, duracion)
  const canSubmit = selected && fecha && horaInicio && !submitting

  const handleSubmit = async () => {
    if (!selected || !user || !fecha) return

    setSubmitting(true)
    setSubmitError("")

    const payload = {
      profesional_id: Number(selected.id),
      profesional_nombre: selected.nombre,
      usuario_id: user.id,
      fecha_reserva: `${fecha}T${horaInicio}:00`,
      res_hora_inicio: `${horaInicio}:00`,
      res_hora_fin: `${horaFin}:00`,
      res_tipo: "NUTRICION",
      res_estado: "PENDIENTE",
      res_comentario: comentario || undefined,
    }

    try {
      await reservaService.createReservaProfesional(payload)
      setSubmitSuccess(true)
      onConfirm()
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { mensaje?: string } } })?.response?.data?.mensaje || "Error al crear la cita"
      setSubmitError(msg)
    } finally {
      setSubmitting(false)
    }
  }

  const footer = (
    <div className="ns-modal-footer">
      <Button variant="ghost" onClick={onClose}>
        Cancelar
      </Button>
      <Button
        variant="primary"
        onClick={handleSubmit}
        disabled={!canSubmit}
      >
        {submitting ? "Agendando..." : "Agendar cita"}
      </Button>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Agendar cita con nutricionista"
      size="md"
      footer={footer}
    >
      {submitSuccess && (
        <div className="ns-modal-success">
          Cita agendada correctamente.
        </div>
      )}

      {submitError && <div className="ns-modal-error">{submitError}</div>}
      {error && <div className="ns-modal-error">{error}</div>}

      <div className="ns-modal-section">
        <span className="ns-modal-label">Selecciona un nutricionista</span>

        {loading ? (
          <div className="ns-modal-loading">
            <div className="ns-modal-spinner" />
            <span>Cargando nutricionistas...</span>
          </div>
        ) : nutricionistas.length === 0 && !error ? (
          <div className="ns-modal-empty">
            No se encontraron nutricionistas disponibles.
          </div>
        ) : (
          <div className="ns-modal-list">
            {nutricionistas.map((n) => (
              <button
                key={n.id}
                className={`ns-modal-item${selectedId === n.id ? " ns-modal-item--selected" : ""}`}
                onClick={() => setSelectedId(n.id)}
                type="button"
              >
                <div className="ns-modal-item-avatar">
                  <User size={20} />
                </div>
                <div className="ns-modal-item-info">
                  <span className="ns-modal-item-name">{n.nombre}</span>
                  <span className="ns-modal-item-specialty">{n.especialidad}</span>
                </div>
                <div className={`ns-modal-item-radio${selectedId === n.id ? " ns-modal-item-radio--active" : ""}`} />
              </button>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <div className="ns-modal-section">
          <span className="ns-modal-label">Datos de la cita</span>

          <div className="ns-modal-fields">
            <div className="ns-modal-field">
              <label className="ns-modal-field-label">Fecha</label>
              <input
                type="date"
                className="ns-modal-input"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div className="ns-modal-field">
              <label className="ns-modal-field-label">Hora inicio</label>
              <input
                type="time"
                className="ns-modal-input"
                value={horaInicio}
                onChange={(e) => setHoraInicio(e.target.value)}
              />
            </div>

            <div className="ns-modal-field">
              <label className="ns-modal-field-label">Duración</label>
              <select
                className="ns-modal-input"
                value={duracion}
                onChange={(e) => setDuracion(Number(e.target.value))}
              >
                {DURACION_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className="ns-modal-field">
              <label className="ns-modal-field-label">Hora fin (calculada)</label>
              <div className="ns-modal-computed">{horaFin}</div>
            </div>

            <div className="ns-modal-field ns-modal-field--full">
              <label className="ns-modal-field-label">Comentario (opcional)</label>
              <textarea
                className="ns-modal-textarea"
                rows={2}
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                placeholder="Algún detalle adicional..."
              />
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
