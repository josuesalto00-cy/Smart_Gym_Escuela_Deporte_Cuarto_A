import { useState, useEffect, useRef, useCallback } from "react"
import { Dumbbell, Flower2, Bike, Stethoscope, Apple, Hand, User, Timer } from "lucide-react"
import Modal from "../ui/Modal"
import Button from "../ui/Button"
import SearchableSelect from "../ui/SearchableSelect"
import { useAuth } from "../../contexts/AuthContext"
import { personaService } from "../../services/personaService"
import { reservaService } from "../../services/reservaService"
import type { Reservation, ReservationType, ProfesionalOption, ReservaProfesionalRequest } from "../../types/reservation"
import styles from "./ReservationCreateModal.module.css"

interface ReservationCreateModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (reservation: Reservation) => void
}

const TIPO_OPTIONS: { value: ReservationType; label: string; icon: React.ReactNode }[] = [
  { value: "crossfit", label: "CrossFit", icon: <Dumbbell size={16} /> },
  { value: "yoga", label: "Yoga", icon: <Flower2 size={16} /> },
  { value: "spinning", label: "Spinning", icon: <Bike size={16} /> },
  { value: "consulta", label: "Consulta", icon: <Stethoscope size={16} /> },
  { value: "nutricion", label: "Nutrición", icon: <Apple size={16} /> },
  { value: "fisioterapia", label: "Fisioterapia", icon: <Hand size={16} /> },
]

const TIPO_ESPECIALIDAD_MAP: Record<ReservationType, string> = {
  crossfit: "CROSSFIT",
  yoga: "YOGA",
  spinning: "SPINNING",
  consulta: "CONSULTA",
  nutricion: "NUTRICIONISTA",
  fisioterapia: "FISIOTERAPIA",
}

const DEPORTES: ReservationType[] = ["crossfit", "yoga", "spinning"]

interface FormData {
  tipo: ReservationType
  profesionalId: string
  fecha: string
  horaInicio: string
  duracion: number
  comentario: string
}

const DURACION_OPTIONS: { value: number; label: string }[] = [
  { value: 15, label: "15 minutos" },
  { value: 30, label: "30 minutos" },
  { value: 45, label: "45 minutos" },
  { value: 60, label: "1 hora" },
  { value: 90, label: "1 hora y media" },
  { value: 120, label: "2 horas" },
  { value: 150, label: "2 horas y media" },
  { value: 180, label: "3 horas" },
]

function calculateEndTime(horaInicio: string, duracionMin: number): string {
  const [h, m] = horaInicio.split(":").map(Number)
  const totalMinutes = h * 60 + m + duracionMin
  const endH = Math.floor(totalMinutes / 60) % 24
  const endM = totalMinutes % 60
  return `${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}`
}

function formatDuration(min: number): string {
  if (min < 60) return `${min} min`
  const h = Math.floor(min / 60)
  const m = min % 60
  return m > 0 ? `${h}h ${m}min` : `${h}h`
}

export default function ReservationCreateModal({ isOpen, onClose, onCreate }: ReservationCreateModalProps) {
  const { user } = useAuth()
  const [form, setForm] = useState<FormData>({ tipo: "crossfit", profesionalId: "", fecha: "", horaInicio: "06:00", duracion: 60, comentario: "" })
  const [profesionales, setProfesionales] = useState<ProfesionalOption[]>([])
  const [loadingProf, setLoadingProf] = useState(false)
  const [errorProf, setErrorProf] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const cacheRef = useRef<Map<string, ProfesionalOption[]>>(new Map())

  const fetchProfesionales = useCallback(async (tipo: ReservationType) => {
    const especialidad = TIPO_ESPECIALIDAD_MAP[tipo]
    const cacheKey = especialidad

    if (cacheRef.current.has(cacheKey)) {
      setProfesionales(cacheRef.current.get(cacheKey)!)
      return
    }

    setLoadingProf(true)
    setErrorProf("")

    try {
      const isDeporte = DEPORTES.includes(tipo)
      let resultado: ProfesionalOption[] = []

      if (isDeporte) {
        const { data: entrenadores } = await personaService.getEntrenadoresByEspecialidad(especialidad)
        const nombres = await Promise.all(
          entrenadores.map(async (e) => {
            try {
              const { data: persona } = await personaService.getPersonaById(e.perId)
              return `${persona.perNombres} ${persona.perApellidos}`
            } catch {
              return `Entrenador #${e.entId}`
            }
          })
        )
        resultado = entrenadores.map((e, i) => ({
          id: String(e.entId),
          nombre: nombres[i],
          especialidad: e.entEspecialidad,
          tipo: "entrenador",
        }))
      } else {
        const { data: medicos } = await personaService.getProfesionalesByEspecialidad(especialidad)
        const nombres = await Promise.all(
          medicos.map(async (m) => {
            try {
              const { data: persona } = await personaService.getPersonaById(m.perId)
              return `${persona.perNombres} ${persona.perApellidos}`
            } catch {
              return `Profesional #${m.perId}`
            }
          })
        )
        resultado = medicos.map((m, i) => ({
          id: String(m.medUsuId),
          nombre: nombres[i],
          especialidad: m.medEspecialidad,
          tipo: "medico",
        }))
      }

      cacheRef.current.set(cacheKey, resultado)
      setProfesionales(resultado)
    } catch {
      setErrorProf("Error al cargar profesionales")
    } finally {
      setLoadingProf(false)
    }
  }, [])

  useEffect(() => {
    if (isOpen) {
      fetchProfesionales(form.tipo)
    }
  }, [isOpen, form.tipo, fetchProfesionales])

  const update = (field: keyof FormData, value: string | number) =>
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "tipo" ? { profesionalId: "" } : {}),
    }))

  const horaFinCalculada = calculateEndTime(form.horaInicio, form.duracion)

  const selectedProf = profesionales.find((p) => p.id === form.profesionalId)

  const handleSubmit = async () => {
    if (!selectedProf || !user) return

    setSubmitting(true)
    setSubmitError("")

    const fechaCompleta = `${form.fecha}T${form.horaInicio}:00`

    const payload: ReservaProfesionalRequest = {
      profesional_id: Number(selectedProf.id),
      profesional_nombre: selectedProf.nombre,
      usuario_id: user.id,
      fecha_reserva: fechaCompleta,
      res_hora_inicio: `${form.horaInicio}:00`,
      res_hora_fin: `${horaFinCalculada}:00`,
      res_tipo: form.tipo.toUpperCase(),
      res_estado: "PENDIENTE",
      res_comentario: form.comentario || undefined,
    }

    try {
      const { data: response } = await reservaService.createReservaProfesional(payload)
      const newReservation: Reservation = {
        id: `r-${response.res_prof_id || Date.now()}`,
        profesional: { id: String(selectedProf.id), nombre: selectedProf.nombre, especialidad: selectedProf.especialidad },
        usuario: String(user.id),
        fecha: form.fecha,
        horaInicio: form.horaInicio,
        horaFin: horaFinCalculada,
        tipo: form.tipo,
        estado: "pendiente",
        comentario: form.comentario || undefined,
      }
      setForm({ tipo: "crossfit", profesionalId: "", fecha: "", horaInicio: "06:00", duracion: 60, comentario: "" })
      cacheRef.current.clear()
      onCreate(newReservation)
      onClose()
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { mensaje?: string } } })?.response?.data?.mensaje || "Error al crear la reserva"
      setSubmitError(msg)
    } finally {
      setSubmitting(false)
    }
  }

  const footer = (
    <div className={styles.footer}>
      <Button variant="ghost" onClick={onClose}>Cancelar</Button>
      <Button variant="primary" onClick={handleSubmit} disabled={!form.fecha || !form.profesionalId || submitting || loadingProf}>
        {submitting ? "Creando..." : "Crear reserva"}
      </Button>
    </div>
  )

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Nueva reserva" size="md" footer={footer}>
      {submitError && <div className={styles.error}>{submitError}</div>}

      <div className={styles.field}>
        <SearchableSelect
          label="Tipo de reserva"
          value={form.tipo}
          options={TIPO_OPTIONS}
          onChange={(v) => update("tipo", v as ReservationType)}
          placeholder="Seleccionar tipo..."
          searchable={false}
        />
      </div>

      <div className={styles.field}>
        {loadingProf ? (
          <div className={styles.loadingContainer}>
            <span className={styles.label}>Profesional</span>
            <div className={styles.loadingBox}>Cargando profesionales...</div>
          </div>
        ) : errorProf ? (
          <div className={styles.field}>
            <span className={styles.label}>Profesional</span>
            <div className={styles.errorBox}>{errorProf}</div>
          </div>
        ) : (
          <SearchableSelect
            label="Profesional"
            value={form.profesionalId}
            options={profesionales.map((p) => ({
              value: p.id,
              label: p.nombre,
              icon: <User size={16} />,
            }))}
            onChange={(v) => update("profesionalId", v)}
            placeholder="Seleccionar profesional..."
            searchPlaceholder="Buscar profesional..."
            emptyMessage="No hay profesionales para este tipo"
          />
        )}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Fecha</label>
          <input type="date" className={styles.input} value={form.fecha} onChange={(e) => update("fecha", e.target.value)} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Hora inicio</label>
          <input type="time" className={styles.input} value={form.horaInicio} onChange={(e) => update("horaInicio", e.target.value)} />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <SearchableSelect
            label="Duración"
            value={String(form.duracion)}
            options={DURACION_OPTIONS.map((o) => ({
              value: String(o.value),
              label: o.label,
              icon: <Timer size={16} />,
            }))}
            onChange={(v) => update("duracion", Number(v))}
            placeholder="Seleccionar duración..."
            searchable={false}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Hora fin (calculada)</label>
          <div className={styles.computedTime}>
            {horaFinCalculada}
            <span className={styles.durationBadge}>{formatDuration(form.duracion)}</span>
          </div>
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Comentario (opcional)</label>
        <textarea className={styles.textarea} rows={3} value={form.comentario} onChange={(e) => update("comentario", e.target.value)} placeholder="Algún detalle adicional..." />
      </div>
    </Modal>
  )
}
