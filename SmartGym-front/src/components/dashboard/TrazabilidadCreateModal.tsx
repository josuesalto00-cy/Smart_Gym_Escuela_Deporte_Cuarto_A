import { useState } from "react"
import Modal from "../ui/Modal"
import Button from "../ui/Button"
import { clinicaService, type TrazabilidadCreate } from "../../services/clinicaService"
import styles from "./TrazabilidadCreateModal.module.css"

interface TrazabilidadCreateModalProps {
  isOpen: boolean
  onClose: () => void
  expId: number
  onCreated: () => void
}

interface FormData {
  traProId: string
  traPeso: string
  traEstatura: string
  traPerimetroAbdominal: string
  traPerimetroCadera: string
  traPorcentajeGrasa: string
  traPorcentajeMusculo: string
  traPresionSistolica: string
  traPresionDiastolica: string
  traFrecuenciaCardiaca: string
  traSaturacionOxigeno: string
}

const INITIAL_FORM: FormData = {
  traProId: "2",
  traPeso: "",
  traEstatura: "",
  traPerimetroAbdominal: "",
  traPerimetroCadera: "",
  traPorcentajeGrasa: "",
  traPorcentajeMusculo: "",
  traPresionSistolica: "",
  traPresionDiastolica: "",
  traFrecuenciaCardiaca: "",
  traSaturacionOxigeno: "",
}

export default function TrazabilidadCreateModal({ isOpen, onClose, expId, onCreated }: TrazabilidadCreateModalProps) {
  const [form, setForm] = useState<FormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [saving, setSaving] = useState(false)
  const [apiError, setApiError] = useState("")

  const update = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }))
    if (apiError) setApiError("")
  }

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {}
    if (!form.traPeso) e.traPeso = "Requerido"
    if (!form.traEstatura) e.traEstatura = "Requerido"
    if (!form.traPorcentajeGrasa) e.traPorcentajeGrasa = "Requerido"
    if (!form.traPorcentajeMusculo) e.traPorcentajeMusculo = "Requerido"
    if (!form.traFrecuenciaCardiaca) e.traFrecuenciaCardiaca = "Requerido"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return

    setSaving(true)
    setApiError("")

    try {
      const now = new Date()
      const fechaISO = now.toISOString().slice(0, 19)

      const payload: TrazabilidadCreate = {
        traProId: parseInt(form.traProId) || 2,
        expId,
        traFechaMedicion: fechaISO,
        traPeso: parseFloat(form.traPeso),
        traEstatura: parseFloat(form.traEstatura),
        traPerimetroAbdominal: parseFloat(form.traPerimetroAbdominal) || 0,
        traPerimetroCadera: parseFloat(form.traPerimetroCadera) || 0,
        traPorcentajeGrasa: parseFloat(form.traPorcentajeGrasa),
        traPorcentajeMusculo: parseFloat(form.traPorcentajeMusculo),
        traPresionSistolica: parseInt(form.traPresionSistolica) || 0,
        traPresionDiastolica: parseInt(form.traPresionDiastolica) || 0,
        traFrecuenciaCardiaca: parseInt(form.traFrecuenciaCardiaca),
        traSaturacionOxigeno: parseFloat(form.traSaturacionOxigeno) || 0,
      }

      console.log("[Trazabilidad] Payload:", payload)
      await clinicaService.createTrazabilidad(payload)
      setForm(INITIAL_FORM)
      onCreated()
      onClose()
    } catch (err) {
      console.error("[Trazabilidad] Error al registrar:", err)
      setApiError("Error al guardar. Verificá los datos e intentá de nuevo.")
    } finally {
      setSaving(false)
    }
  }

  const handleClose = () => {
    setForm(INITIAL_FORM)
    setErrors({})
    setApiError("")
    onClose()
  }

  const f = (
    label: string,
    field: keyof FormData,
    type = "number",
    required = false,
    placeholder = ""
  ) => (
    <div className={styles.field}>
      <label className={styles.label}>
        {label} {required && <span className={styles.req}>*</span>}
      </label>
      <input
        className={`${styles.input} ${errors[field] ? styles.inputError : ""}`}
        type={type}
        value={form[field]}
        onChange={(e) => update(field, e.target.value)}
        placeholder={placeholder}
        step={type === "number" ? "any" : undefined}
      />
      {errors[field] && <span className={styles.error}>{errors[field]}</span>}
    </div>
  )

  const footer = (
    <div className={styles.footer}>
      <Button variant="ghost" onClick={handleClose} disabled={saving}>Cancelar</Button>
      <Button variant="primary" onClick={handleSubmit} loading={saving}>Guardar</Button>
    </div>
  )

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Registrar Medición" size="lg" footer={footer}>
      <div className={styles.content}>
        {apiError && <div className={styles.apiError}>{apiError}</div>}

        <div className={styles.sectionTitle}>Profesional</div>
        <div className={styles.row}>
          {f("ID Profesional", "traProId", "number", true, "2")}
        </div>

        <div className={styles.divider} />

        <div className={styles.sectionTitle}>Datos Básicos</div>
        <div className={styles.row}>
          {f("Peso (kg)", "traPeso", "number", true, "ej: 72.5")}
          {f("Estatura (m)", "traEstatura", "number", true, "ej: 1.75")}
        </div>

        <div className={styles.divider} />

        <div className={styles.sectionTitle}>Composición Corporal</div>
        <div className={styles.row}>
          {f("% Grasa corporal", "traPorcentajeGrasa", "number", true, "ej: 18.5")}
          {f("% Masa muscular", "traPorcentajeMusculo", "number", true, "ej: 42.3")}
        </div>
        <div className={styles.row}>
          {f("Perímetro abdominal (cm)", "traPerimetroAbdominal", "number", false, "ej: 88.2")}
          {f("Perímetro cadera (cm)", "traPerimetroCadera", "number", false, "ej: 94.1")}
        </div>

        <div className={styles.divider} />

        <div className={styles.sectionTitle}>Signos Vitales</div>
        <div className={styles.row}>
          {f("Presión sistólica (mmHg)", "traPresionSistolica", "number", false, "ej: 120")}
          {f("Presión diastólica (mmHg)", "traPresionDiastolica", "number", false, "ej: 80")}
        </div>
        <div className={styles.row}>
          {f("Frecuencia cardíaca (bpm)", "traFrecuenciaCardiaca", "number", true, "ej: 72")}
          {f("Saturación O₂ (%)", "traSaturacionOxigeno", "number", false, "ej: 98")}
        </div>
      </div>
    </Modal>
  )
}
