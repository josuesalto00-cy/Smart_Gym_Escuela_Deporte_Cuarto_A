import { useState, useEffect, useCallback } from "react"
import { Save, X } from "lucide-react"
import { Input, Select, DatePicker, Button, Card, FormSection } from "../ui"
import { personaService } from "../../services/personaService"
import { clinicaService } from "../../services/clinicaService"
import type { Expediente } from "../../types/progress"
import styles from "./ClinicForm.module.css"

const ORIGEN_OPTIONS = [
  { value: "SISTEMA", label: "Sistema Automático" },
  { value: "PROFESIONAL", label: "Profesional" },
  { value: "IA", label: "IA" },
]

const TIPO_ALERTA_OPTIONS = [
  { value: "SOBREESFUERZO", label: "Sobreesfuerzo" },
  { value: "RPE_ALTO", label: "RPE Alto" },
  { value: "RIESGO_LESION", label: "Riesgo de Lesión" },
]

const ESTADO_OPTIONS = [
  { value: "pendiente", label: "Pendiente" },
  { value: "revisada", label: "Revisada" },
  { value: "resuelta", label: "Resuelta" },
  { value: "escalada", label: "Escalada" },
]

interface AlertsForm {
  profesionalResponsable: string
  origen: string
  tipoAlerta: string
  fecha: string
  reporteSesion: string
  frecuenciaCardiaca: string
  volumenSemanal: string
  referenciaRegistro: string
  estado: string
}

const INITIAL_FORM: AlertsForm = {
  profesionalResponsable: "",
  origen: "",
  tipoAlerta: "",
  fecha: "",
  reporteSesion: "",
  frecuenciaCardiaca: "",
  volumenSemanal: "",
  referenciaRegistro: "",
  estado: "",
}

interface ProfesionalOption {
  value: string
  label: string
}

interface Props {
  expediente: Expediente | null
  onSaved: () => void
}

export default function ClinicAlertsForm({ expediente, onSaved }: Props) {
  const [form, setForm] = useState<AlertsForm>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof AlertsForm, string>>>({})
  const [saving, setSaving] = useState(false)
  const [profesionales, setProfesionales] = useState<ProfesionalOption[]>([])
  const [loadingProf, setLoadingProf] = useState(false)

  const fetchProfesionales = useCallback(async () => {
    setLoadingProf(true)
    try {
      const { data: medicos } = await personaService.getProfesionalesByEspecialidad("FISIOTERAPIA")
      const options = await Promise.all(
        medicos.map(async (m) => {
          try {
            const { data: persona } = await personaService.getPersonaById(m.perId)
            return { value: String(m.perId), label: `${persona.perNombres} ${persona.perApellidos}` }
          } catch {
            return { value: String(m.perId), label: `Profesional #${m.perId}` }
          }
        })
      )
      setProfesionales(options)
    } catch {
      setProfesionales([])
    } finally {
      setLoadingProf(false)
    }
  }, [])

  useEffect(() => {
    fetchProfesionales()
  }, [fetchProfesionales])

  const update = (field: keyof AlertsForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof AlertsForm, string>> = {}
    if (!form.profesionalResponsable) newErrors.profesionalResponsable = "Seleccioná un profesional"
    if (!form.origen) newErrors.origen = "Seleccioná el origen"
    if (!form.tipoAlerta) newErrors.tipoAlerta = "Seleccioná el tipo de alerta"
    if (!form.fecha) newErrors.fecha = "Seleccioná una fecha"
    if (form.frecuenciaCardiaca && (Number(form.frecuenciaCardiaca) < 40 || Number(form.frecuenciaCardiaca) > 220)) {
      newErrors.frecuenciaCardiaca = "Valor fuera de rango (40-220 bpm)"
    }
    if (form.volumenSemanal && (Number(form.volumenSemanal) < 0 || Number(form.volumenSemanal) > 100)) {
      newErrors.volumenSemanal = "Debe ser entre 0 y 100%"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validate() || !expediente) return
    setSaving(true)
    try {
      await clinicaService.createAlerta({
        expId: expediente.expId,
        aleOrigen: form.origen,
        aleProId: Number(form.profesionalResponsable),
        aleTipo: form.tipoAlerta,
        aleReporteSesion: Number(form.reporteSesion) || 0,
        aleFrecuenciaCardiacaEjercicio: Number(form.frecuenciaCardiaca) || 0,
        aleVolumenSemanal: Number(form.volumenSemanal) || 0,
        aleReferenciaId: form.referenciaRegistro || null,
      })
      setForm(INITIAL_FORM)
      setErrors({})
      onSaved()
    } catch (err) {
      console.error("Error al guardar alerta:", err)
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setForm(INITIAL_FORM)
    setErrors({})
  }

  return (
    <div className={styles.formWrapper}>
      <Card padding="lg">
        <FormSection title="Información">
          <div className={styles.row}>
            <Select
              label="Profesional Responsable"
              value={form.profesionalResponsable}
              options={profesionales}
              onChange={(v) => update("profesionalResponsable", v)}
              placeholder={loadingProf ? "Cargando..." : "Seleccionar..."}
            />
            <Select
              label="Origen"
              value={form.origen}
              options={ORIGEN_OPTIONS}
              onChange={(v) => update("origen", v)}
              placeholder="Seleccionar..."
            />
          </div>
          {errors.profesionalResponsable && <span className={styles.error}>{errors.profesionalResponsable}</span>}
          {errors.origen && <span className={styles.error}>{errors.origen}</span>}

          <div className={styles.row}>
            <Select
              label="Tipo de Alerta"
              value={form.tipoAlerta}
              options={TIPO_ALERTA_OPTIONS}
              onChange={(v) => update("tipoAlerta", v)}
              placeholder="Seleccionar..."
            />
            <Select
              label="Estado"
              value={form.estado}
              options={ESTADO_OPTIONS}
              onChange={(v) => update("estado", v)}
              placeholder="Seleccionar..."
            />
          </div>
          {errors.tipoAlerta && <span className={styles.error}>{errors.tipoAlerta}</span>}
        </FormSection>

        <div className={styles.divider} />

        <FormSection title="Indicadores">
          <div className={styles.row}>
            <DatePicker
              label="Fecha"
              value={form.fecha}
              onChange={(e) => update("fecha", e.target.value)}
              required
            />
            <Input
              label="Reporte de Sesión (1–10)"
              type="number"
              value={form.reporteSesion}
              onChange={(e) => update("reporteSesion", e.target.value)}
              placeholder="Ej: 7"
              feedback={errors.reporteSesion}
              feedbackType={errors.reporteSesion ? "error" : ""}
            />
          </div>
          {errors.fecha && <span className={styles.error}>{errors.fecha}</span>}

          <div className={styles.row}>
            <Input
              label="Frecuencia Cardíaca (bpm)"
              type="number"
              value={form.frecuenciaCardiaca}
              onChange={(e) => update("frecuenciaCardiaca", e.target.value)}
              placeholder="Ej: 145"
              feedback={errors.frecuenciaCardiaca}
              feedbackType={errors.frecuenciaCardiaca ? "error" : ""}
            />
            <Input
              label="Volumen Semanal (%)"
              type="number"
              value={form.volumenSemanal}
              onChange={(e) => update("volumenSemanal", e.target.value)}
              placeholder="Ej: 75"
              feedback={errors.volumenSemanal}
              feedbackType={errors.volumenSemanal ? "error" : ""}
            />
          </div>
        </FormSection>

        <div className={styles.divider} />

        <FormSection title="Seguimiento">
          <div className={styles.row}>
            <Input
              label="Referencia del Registro"
              value={form.referenciaRegistro}
              onChange={(e) => update("referenciaRegistro", e.target.value)}
              placeholder="Ej: REG-2026-0042"
            />
            <div />
          </div>
        </FormSection>

        <div className={styles.actions}>
          <Button variant="ghost" icon={<X size={16} />} onClick={handleCancel}>Cancelar</Button>
          <Button variant="primary" icon={<Save size={16} />} onClick={handleSave} disabled={saving}>
            {saving ? "Guardando..." : "Guardar"}
          </Button>
        </div>
      </Card>
    </div>
  )
}
