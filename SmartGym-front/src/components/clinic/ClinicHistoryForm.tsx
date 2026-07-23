import { useState, useEffect, useCallback } from "react"
import { Save, X } from "lucide-react"
import { Select, DatePicker, TextArea, Button, Card, FormSection } from "../ui"
import { personaService } from "../../services/personaService"
import { clinicaService } from "../../services/clinicaService"
import type { Expediente } from "../../types/progress"
import styles from "./ClinicForm.module.css"

const TIPO_OPTIONS = [
  { value: "LESION", label: "Lesión" },
  { value: "ENFERMEDAD", label: "Enfermedad" },
  { value: "RESTRICION", label: "Restricción" },
  { value: "CIRUGIA", label: "Cirugía" },
  { value: "OTRO", label: "Otro" },
]

const ESTADO_OPTIONS = [
  { value: "ACTIVO", label: "Activo" },
  { value: "FINALIZADO", label: "Finalizado" },
  { value: "CRONICO", label: "Crónico" },
]

const ZONA_OPTIONS = [
  { value: "Rodilla", label: "Rodilla" },
  { value: "Hombro", label: "Hombro" },
  { value: "Espalda", label: "Espalda" },
  { value: "Tobillo", label: "Tobillo" },
  { value: "Cadera", label: "Cadera" },
  { value: "Codo", label: "Codo" },
  { value: "Muñeca", label: "Muñeca" },
  { value: "Cuello", label: "Cuello" },
]

interface HistoryForm {
  profesional: string
  tipo: string
  estado: string
  zonaAfectada: string
  fechaInicio: string
  fechaFin: string
  descripcion: string
}

const INITIAL_FORM: HistoryForm = {
  profesional: "",
  tipo: "",
  estado: "",
  zonaAfectada: "",
  fechaInicio: "",
  fechaFin: "",
  descripcion: "",
}

interface Props {
  expediente: Expediente | null
  onSaved: () => void
}

export default function ClinicHistoryForm({ expediente, onSaved }: Props) {
  const [form, setForm] = useState<HistoryForm>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof HistoryForm, string>>>({})
  const [saving, setSaving] = useState(false)
  const [profesionales, setProfesionales] = useState<{ value: string; label: string }[]>([])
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

  const update = (field: keyof HistoryForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof HistoryForm, string>> = {}
    if (!form.profesional) newErrors.profesional = "Seleccioná un profesional"
    if (!form.tipo) newErrors.tipo = "Seleccioná un tipo"
    if (!form.estado) newErrors.estado = "Seleccioná un estado"
    if (!form.fechaInicio) newErrors.fechaInicio = "Seleccioná una fecha de inicio"
    if (form.fechaFin && form.fechaInicio && form.fechaFin < form.fechaInicio) {
      newErrors.fechaFin = "La fecha fin no puede ser anterior a la inicio"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validate() || !expediente) return
    setSaving(true)
    try {
      await clinicaService.createHistorial({
        expId: expediente.expId,
        hisTipo: form.tipo,
        hisEstado: form.estado,
        hisZona: form.zonaAfectada,
        hisFechaInicio: form.fechaInicio,
        hisFechaFin: form.fechaFin || null,
        hisDescripcion: form.descripcion,
        hisRegistradoPor: Number(form.profesional),
        hisFechaRegistro: new Date().toISOString(),
        hisEstadoBorrar: false,
      })
      setForm(INITIAL_FORM)
      setErrors({})
      onSaved()
    } catch (err) {
      console.error("Error al guardar historial:", err)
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
        <FormSection title="Información General">
          <div className={styles.row}>
            <Select
              label="Profesional Responsable"
              value={form.profesional}
              options={profesionales}
              onChange={(v) => update("profesional", v)}
              placeholder={loadingProf ? "Cargando..." : "Seleccionar..."}
            />
            <Select
              label="Tipo"
              value={form.tipo}
              options={TIPO_OPTIONS}
              onChange={(v) => update("tipo", v)}
              placeholder="Seleccionar..."
            />
          </div>
          {errors.profesional && <span className={styles.error}>{errors.profesional}</span>}
          {errors.tipo && <span className={styles.error}>{errors.tipo}</span>}

          <div className={styles.row}>
            <Select
              label="Estado"
              value={form.estado}
              options={ESTADO_OPTIONS}
              onChange={(v) => update("estado", v)}
              placeholder="Seleccionar..."
            />
            <Select
              label="Zona afectada"
              value={form.zonaAfectada}
              options={ZONA_OPTIONS}
              onChange={(v) => update("zonaAfectada", v)}
              placeholder="Seleccionar..."
            />
          </div>
          {errors.estado && <span className={styles.error}>{errors.estado}</span>}
        </FormSection>

        <div className={styles.divider} />

        <FormSection title="Periodo">
          <div className={styles.row}>
            <DatePicker
              label="Fecha inicio"
              value={form.fechaInicio}
              onChange={(e) => update("fechaInicio", e.target.value)}
              required
            />
            <DatePicker
              label="Fecha fin"
              value={form.fechaFin}
              onChange={(e) => update("fechaFin", e.target.value)}
              min={form.fechaInicio}
            />
          </div>
          {errors.fechaInicio && <span className={styles.error}>{errors.fechaInicio}</span>}
          {errors.fechaFin && <span className={styles.error}>{errors.fechaFin}</span>}
        </FormSection>

        <div className={styles.divider} />

        <FormSection title="Descripción">
          <TextArea
            label="Descripción"
            value={form.descripcion}
            onChange={(e) => update("descripcion", e.target.value)}
            placeholder="Describe los síntomas, diagnóstico o tratamiento..."
            rows={3}
          />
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
