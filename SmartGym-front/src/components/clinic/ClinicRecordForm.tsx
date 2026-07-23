import { useState, useEffect } from "react"
import { Save, X } from "lucide-react"
import { DatePicker, Switch, TextArea, Button, Card, FormSection } from "../ui"
import { clinicaService } from "../../services/clinicaService"
import type { Expediente } from "../../types/progress"
import styles from "./ClinicForm.module.css"

interface RecordForm {
  fechaApertura: string
  aptoParaEntrenar: boolean
  proximaRevision: string
  observaciones: string
}

const INITIAL_FORM: RecordForm = {
  fechaApertura: "",
  aptoParaEntrenar: true,
  proximaRevision: "",
  observaciones: "",
}

interface Props {
  expediente: Expediente | null
  onSaved: () => void
}

export default function ClinicRecordForm({ expediente, onSaved }: Props) {
  const [form, setForm] = useState<RecordForm>(INITIAL_FORM)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (expediente) {
      setForm({
        fechaApertura: expediente.expFechaApertura || "",
        aptoParaEntrenar: expediente.expAptoEntrenar,
        proximaRevision: expediente.expProximaRevision || "",
        observaciones: expediente.expObservaciones || "",
      })
    }
  }, [expediente])

  const update = <K extends keyof RecordForm>(field: K, value: RecordForm[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    if (!expediente) return
    setSaving(true)
    try {
      await clinicaService.updateExpediente({
        expId: expediente.expId,
        perId: expediente.perId,
        expAptoEntrenar: form.aptoParaEntrenar,
        expEstadoBorrar: expediente.expEstadoBorrar,
        expFechaActualizacion: new Date().toISOString(),
        expFechaApertura: form.fechaApertura,
        expObservaciones: form.observaciones,
        expProximaRevision: form.proximaRevision,
      })
      onSaved()
    } catch (err) {
      console.error("Error al guardar expediente:", err)
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    if (expediente) {
      setForm({
        fechaApertura: expediente.expFechaApertura || "",
        aptoParaEntrenar: expediente.expAptoEntrenar,
        proximaRevision: expediente.expProximaRevision || "",
        observaciones: expediente.expObservaciones || "",
      })
    }
  }

  return (
    <div className={styles.formWrapper}>
      <Card padding="lg">
        <FormSection title="Datos del Expediente">
          <div className={styles.row}>
            <DatePicker
              label="Fecha de Apertura"
              value={form.fechaApertura}
              onChange={(e) => update("fechaApertura", e.target.value)}
              required
            />
            <Switch
              label="¿Apto para entrenar?"
              checked={form.aptoParaEntrenar}
              onChange={(checked) => update("aptoParaEntrenar", checked)}
            />
          </div>
        </FormSection>

        <div className={styles.divider} />

        <FormSection title="Evaluación">
          <div className={styles.row}>
            <DatePicker
              label="Próxima Revisión"
              value={form.proximaRevision}
              onChange={(e) => update("proximaRevision", e.target.value)}
              min={new Date().toISOString().split("T")[0]}
            />
            <div />
          </div>
        </FormSection>

        <div className={styles.divider} />

        <FormSection title="Observaciones">
          <TextArea
            label="Observaciones"
            value={form.observaciones}
            onChange={(e) => update("observaciones", e.target.value)}
            placeholder="Agrega observaciones relevantes sobre el estado del paciente..."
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
