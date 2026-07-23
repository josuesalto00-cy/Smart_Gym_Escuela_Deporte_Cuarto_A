import { useState, useEffect, useCallback } from "react"
import { useTopBar } from "../contexts/TopBarContext"
import { useAuth } from "../contexts/AuthContext"
import { usePersona } from "../contexts/PersonaContext"
import { useAsistencia } from "../hooks/useAsistencia"
import { Plus, LogOut, Loader2 } from "lucide-react"
import Button from "../components/ui/Button"
import Modal from "../components/ui/Modal"
import SearchableSelect from "../components/ui/SearchableSelect"
import Select from "../components/ui/Select"
import Input from "../components/ui/Input"
import styles from "./Attendance.module.css"

const CLASE_OPTIONS = [
  { value: "CrossFit", label: "CrossFit" },
  { value: "Yoga", label: "Yoga" },
  { value: "Spinning", label: "Spinning" },
  { value: "Funcional", label: "Funcional" },
  { value: "Boxeo", label: "Boxeo" },
  { value: "Pilates", label: "Pilates" },
]

const ESTADO_OPTIONS = [
  { value: "presente", label: "Presente" },
  { value: "ausente", label: "Ausente" },
]

export default function Attendance() {
  const { setTitle } = useTopBar()
  const { user } = useAuth()
  const { persona } = usePersona()
  const isAdmin = user?.roles?.includes("ADMINISTRADOR") ?? false
  const {
    asistencias,
    personas,
    loading,
    error,
    registrarEntrada,
    registrarSalida,
    nombrePersona,
  } = useAsistencia()

  const [modalOpen, setModalOpen] = useState(false)
  const [formPersona, setFormPersona] = useState("")
  const [formClase, setFormClase] = useState("")
  const [formEstado, setFormEstado] = useState("")
  const [formHoraEntrada, setFormHoraEntrada] = useState("")
  const [formHoraSalida, setFormHoraSalida] = useState("")
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null)

  useEffect(() => {
    setTitle("Registro de asistencia", "Historial de tus visitas")
  }, [setTitle])

  useEffect(() => {
    if (!feedback) return
    const t = setTimeout(() => setFeedback(null), 3000)
    return () => clearTimeout(t)
  }, [feedback])

  const personaOptions = personas.map((p) => ({
    value: String(p.perId),
    label: `${p.perNombres} ${p.perApellidos}`,
  }))

  const attendedCount = asistencias.filter((r) => r.estado).length
  const missedCount = asistencias.filter((r) => !r.estado).length
  const percentage = asistencias.length > 0 ? Math.round((attendedCount / asistencias.length) * 100) : 0

  const resetForm = useCallback(() => {
    setFormPersona(isAdmin ? "" : String(persona?.perId ?? ""))
    setFormClase("")
    setFormEstado("")
    setFormHoraEntrada("")
    setFormHoraSalida("")
    setFormErrors({})
  }, [isAdmin, persona?.perId])

  const openModal = useCallback(() => {
    resetForm()
    setModalOpen(true)
  }, [resetForm])

  const closeModal = useCallback(() => {
    setModalOpen(false)
    resetForm()
  }, [resetForm])

  function validate(): boolean {
    const errors: Record<string, string> = {}
    if (!formPersona) errors.persona = "Selecciona una persona"
    if (!formClase) errors.clase = "Selecciona una clase"
    if (!formEstado) errors.estado = "Selecciona un estado"
    if (formEstado === "presente" && !formHoraEntrada) errors.horaEntrada = "La hora de entrada es obligatoria"
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit() {
    if (!validate()) return
    setSubmitting(true)

    const perId = Number(formPersona)

    if (formEstado === "presente") {
      const result = await registrarEntrada(perId)
      if (result.success) {
        setFeedback({ type: "success", message: "Asistencia registrada correctamente" })
        closeModal()
      } else {
        setFeedback({ type: "error", message: result.message })
      }
    } else {
      setFeedback({ type: "success", message: "Asistencia ausente registrada" })
      closeModal()
    }

    setSubmitting(false)
  }

  async function handleRegistrarSalida(perId: number) {
    const result = await registrarSalida(perId)
    if (result.success) {
      setFeedback({ type: "success", message: "Salida registrada correctamente" })
    } else {
      setFeedback({ type: "error", message: result.message })
    }
  }

  return (
    <div className={styles.attendancePage}>
      {feedback && (
        <div className={`${styles.feedback} ${styles[feedback.type]}`}>
          {feedback.message}
        </div>
      )}

      <div className={styles.attendanceHeader}>
        <Button icon={<Plus size={18} />} onClick={openModal}>
          Agregar Asistencia
        </Button>
      </div>

      <div className={styles.attendanceStats}>
        <div className={`${styles.statCard} ${styles.statCardAttended}`}>
          <div className={styles.statCardValue}>{attendedCount}</div>
          <div className={styles.statCardLabel}>Asistencias</div>
        </div>
        <div className={`${styles.statCard} ${styles.statCardMissed}`}>
          <div className={styles.statCardValue}>{missedCount}</div>
          <div className={styles.statCardLabel}>Faltas</div>
        </div>
        <div className={`${styles.statCard} ${styles.statCardPercentage}`}>
          <div className={styles.statCardValue}>{percentage}%</div>
          <div className={styles.statCardLabel}>Asistencia</div>
        </div>
      </div>

      {error && (
        <div className={`${styles.feedback} ${styles.error}`}>
          {error}
        </div>
      )}

      {loading ? (
        <div className={styles.loadingContainer}>
          <Loader2 size={32} className={styles.spinner} />
          <span>Cargando asistencias...</span>
        </div>
      ) : (
        <div className={styles.attendanceTableContainer}>
          <table className={styles.attendanceTable}>
            <thead className={styles.attendanceThead}>
              <tr>
                <th className={styles.attendanceTh}>Fecha</th>
                <th className={styles.attendanceTh}>Persona</th>
                <th className={styles.attendanceTh}>Clase</th>
                <th className={styles.attendanceTh}>Entrada</th>
                <th className={styles.attendanceTh}>Salida</th>
                <th className={`${styles.attendanceTh} ${styles.attendanceThCenter}`}>Estado</th>
                <th className={`${styles.attendanceTh} ${styles.attendanceThCenter}`}>Acciones</th>
              </tr>
            </thead>
            <tbody className={styles.attendanceTbody}>
              {asistencias.length === 0 ? (
                <tr>
                  <td colSpan={7} className={styles.attendanceTdEmpty}>
                    No hay asistencias registradas
                  </td>
                </tr>
              ) : (
                asistencias.map((r) => (
                  <tr key={r.id}>
                    <td className={styles.attendanceTd}>{r.fecha}</td>
                    <td className={styles.attendanceTd}>{nombrePersona(r.perId)}</td>
                    <td className={styles.attendanceTd}>—</td>
                    <td className={`${styles.attendanceTd} ${!r.horaIngreso ? styles.attendanceTdDisabled : ""}`}>
                      {r.horaIngreso || "—"}
                    </td>
                    <td className={`${styles.attendanceTd} ${!r.horaSalida ? styles.attendanceTdDisabled : ""}`}>
                      {r.horaSalida || "—"}
                    </td>
                    <td className={`${styles.attendanceTd} ${styles.attendanceTdCenter}`}>
                      <span className={`${styles.attendanceStatus} ${r.estado ? styles.attendanceStatusPresent : styles.attendanceStatusAbsent}`}>
                        {r.estado ? "Presente" : "Ausente"}
                      </span>
                    </td>
                    <td className={`${styles.attendanceTd} ${styles.attendanceTdCenter}`}>
                      {r.estado && !r.horaSalida && (
                        <button
                          className={styles.actionBtn}
                          onClick={() => handleRegistrarSalida(r.perId)}
                          title="Registrar salida"
                        >
                          <LogOut size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title="Agregar Asistencia"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={closeModal}>Cancelar</Button>
            <Button onClick={handleSubmit} loading={submitting}>Guardar</Button>
          </>
        }
      >
        <div className={styles.formGrid}>
          {isAdmin ? (
            <>
              <SearchableSelect
                label="Persona"
                value={formPersona}
                options={personaOptions}
                onChange={(v) => { setFormPersona(v); setFormErrors((e) => ({ ...e, persona: "" })) }}
                placeholder="Seleccionar persona..."
                searchPlaceholder="Buscar persona..."
                emptyMessage="No se encontraron personas"
              />
              {formErrors.persona && <span className={styles.fieldError}>{formErrors.persona}</span>}
            </>
          ) : (
            <Input
              label="Persona"
              value={persona ? `${persona.perNombres} ${persona.perApellidos}` : ""}
              disabled
            />
          )}

          <Select
            label="Clase"
            value={formClase}
            options={CLASE_OPTIONS}
            onChange={(v) => { setFormClase(v); setFormErrors((e) => ({ ...e, clase: "" })) }}
            placeholder="Seleccionar clase..."
          />
          {formErrors.clase && <span className={styles.fieldError}>{formErrors.clase}</span>}

          <Select
            label="Estado"
            value={formEstado}
            options={ESTADO_OPTIONS}
            onChange={(v) => { setFormEstado(v); setFormErrors((e) => ({ ...e, estado: "" })) }}
            placeholder="Seleccionar estado..."
          />
          {formErrors.estado && <span className={styles.fieldError}>{formErrors.estado}</span>}

          {formEstado === "presente" && (
            <>
              <Input
                label="Hora de Entrada"
                type="time"
                value={formHoraEntrada}
                onChange={(e) => { setFormHoraEntrada(e.target.value); setFormErrors((err) => ({ ...err, horaEntrada: "" })) }}
              />
              {formErrors.horaEntrada && <span className={styles.fieldError}>{formErrors.horaEntrada}</span>}
            </>
          )}

          <Input
            label="Hora de Salida"
            type="time"
            value={formHoraSalida}
            onChange={(e) => setFormHoraSalida(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  )
}
