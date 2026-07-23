import { useState } from "react"
import { Input, Select, TextArea, FormSection } from "../ui"
import styles from "./OnboardingSteps.module.css"

const OBJETIVO_OPTIONS = [
  { value: "Bajar", label: "Bajar de peso" },
  { value: "Mantener", label: "Mantener peso" },
  { value: "Subir", label: "Subir de peso" },
]

const FRECUENCIA_OPTIONS = [
  { value: "Sedentario", label: "Sedentario" },
  { value: "Rutinario", label: "Rutinario" },
  { value: "Siempre", label: "Siempre activo" },
]

export interface ClienteFormData {
  perPeso: string
  perAltura: string
  perEnfermedades: string
  perLesiones: string
  perObjetivo: string
  perFreDeportiva: string
  perHabitos: string
}

interface ClienteStepProps {
  onNext: (data: ClienteFormData) => void
  onBack: () => void
  initialData?: ClienteFormData | null
  hidden?: boolean
}

export default function ClienteStep({ onNext, onBack, initialData, hidden }: ClienteStepProps) {
  const [form, setForm] = useState<ClienteFormData>(
    initialData || {
      perPeso: "",
      perAltura: "",
      perEnfermedades: "",
      perLesiones: "",
      perObjetivo: "",
      perFreDeportiva: "",
      perHabitos: "",
    }
  )

  const update = <K extends keyof ClienteFormData>(field: K, value: ClienteFormData[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className={`${styles.stepContent} ${hidden ? styles.hidden : ""}`}>
      <FormSection title="Perfil Físico" description="Información sobre tu estado físico y objetivos">
        <div className={styles.row}>
          <Input
            label="Peso (kg)"
            type="number"
            value={form.perPeso}
            onChange={(e) => update("perPeso", e.target.value)}
            placeholder="Ej: 75"
          />
          <Input
            label="Altura (cm)"
            type="number"
            value={form.perAltura}
            onChange={(e) => update("perAltura", e.target.value)}
            placeholder="Ej: 175"
          />
        </div>

        <div className={styles.row}>
          <Select
            label="Objetivo"
            value={form.perObjetivo}
            options={OBJETIVO_OPTIONS}
            onChange={(v) => update("perObjetivo", v)}
            placeholder="Seleccionar..."
          />
          <Select
            label="Frecuencia deportiva"
            value={form.perFreDeportiva}
            options={FRECUENCIA_OPTIONS}
            onChange={(v) => update("perFreDeportiva", v)}
            placeholder="Seleccionar..."
          />
        </div>

        <TextArea
          label="Enfermedades"
          value={form.perEnfermedades}
          onChange={(e) => update("perEnfermedades", e.target.value)}
          placeholder="Cardíacas, alergias, otras..."
          rows={2}
        />

        <TextArea
          label="Lesiones"
          value={form.perLesiones}
          onChange={(e) => update("perLesiones", e.target.value)}
          placeholder="Cirugías, operaciones, lesiones..."
          rows={2}
        />

        <TextArea
          label="Hábitos patológicos"
          value={form.perHabitos}
          onChange={(e) => update("perHabitos", e.target.value)}
          placeholder="Describe hábitos relevantes..."
          rows={2}
        />
      </FormSection>

      <div className={styles.actions}>
        <button type="button" className={styles.backBtn} onClick={onBack}>
          Anterior
        </button>
        <button type="button" className={styles.nextBtn} onClick={() => onNext(form)}>
          Siguiente
        </button>
      </div>
    </div>
  )
}
