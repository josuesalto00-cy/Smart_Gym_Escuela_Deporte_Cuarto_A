import { useState } from "react"
import { Input, Select, DatePicker, FormSection } from "../ui"
import styles from "./OnboardingSteps.module.css"

const GENERO_OPTIONS = [
  { value: "Masculino", label: "Masculino" },
  { value: "Femenino", label: "Femenino" },
]

export interface PersonaFormData {
  perCedula: string
  perNombres: string
  perApellidos: string
  perFechaNacimiento: string
  perGenero: string
  perTelefono: string
  perDireccion: string
}

interface PersonaStepProps {
  onNext: (data: PersonaFormData) => void
  initialData?: PersonaFormData | null
  hidden?: boolean
}

export default function PersonaStep({ onNext, initialData, hidden }: PersonaStepProps) {
  const [form, setForm] = useState<PersonaFormData>(
    initialData || {
      perCedula: "",
      perNombres: "",
      perApellidos: "",
      perFechaNacimiento: "",
      perGenero: "",
      perTelefono: "",
      perDireccion: "",
    }
  )
  const [errors, setErrors] = useState<Partial<Record<keyof PersonaFormData, string>>>({})

  const update = <K extends keyof PersonaFormData>(field: K, value: PersonaFormData[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const validate = (): boolean => {
    const e: Partial<Record<keyof PersonaFormData, string>> = {}
    if (!form.perCedula.trim()) e.perCedula = "La cédula es obligatoria"
    if (!form.perNombres.trim()) e.perNombres = "Los nombres son obligatorios"
    if (!form.perApellidos.trim()) e.perApellidos = "Los apellidos son obligatorios"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (validate()) onNext(form)
  }

  return (
    <div className={`${styles.stepContent} ${hidden ? styles.hidden : ""}`}>
      <FormSection title="Datos Personales" description="Información básica para tu registro">
        <div className={styles.row}>
          <Input
            label="Cédula"
            value={form.perCedula}
            onChange={(e) => update("perCedula", e.target.value)}
            placeholder="Ej: 30.123.456"
            required
            feedback={errors.perCedula}
            feedbackType={errors.perCedula ? "error" : ""}
          />
          <div />
        </div>

        <div className={styles.row}>
          <Input
            label="Nombres"
            value={form.perNombres}
            onChange={(e) => update("perNombres", e.target.value)}
            placeholder="Tus nombres"
            required
            feedback={errors.perNombres}
            feedbackType={errors.perNombres ? "error" : ""}
          />
          <Input
            label="Apellidos"
            value={form.perApellidos}
            onChange={(e) => update("perApellidos", e.target.value)}
            placeholder="Tus apellidos"
            required
            feedback={errors.perApellidos}
            feedbackType={errors.perApellidos ? "error" : ""}
          />
        </div>

        <div className={styles.row}>
          <DatePicker
            label="Fecha de nacimiento"
            value={form.perFechaNacimiento}
            onChange={(e) => update("perFechaNacimiento", e.target.value)}
          />
          <Select
            label="Género"
            value={form.perGenero}
            options={GENERO_OPTIONS}
            onChange={(v) => update("perGenero", v)}
            placeholder="Seleccionar..."
          />
        </div>

        <div className={styles.row}>
          <Input
            label="Teléfono"
            value={form.perTelefono}
            onChange={(e) => update("perTelefono", e.target.value)}
            placeholder="Ej: +54 11 1234-5678"
          />
          <Input
            label="Dirección"
            value={form.perDireccion}
            onChange={(e) => update("perDireccion", e.target.value)}
            placeholder="Tu dirección completa"
          />
        </div>
      </FormSection>

      <div className={styles.actions}>
        <button type="button" className={styles.nextBtn} onClick={handleNext}>
          Siguiente
        </button>
      </div>
    </div>
  )
}
