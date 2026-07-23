import { useState, useEffect } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Calendar,
  Target,
  ClipboardList,
  Dumbbell,
  Loader2,
} from "lucide-react"
import Button from "../../ui/Button"
import Card from "../../ui/Card"
import Input from "../../ui/Input"
import Select from "../../ui/Select"
import { useTopBar } from "../../../contexts/TopBarContext"
import { usePersona } from "../../../contexts/PersonaContext"
import { personaService } from "../../../services/personaService"
import type {
  PlanEntrenamiento,
  PlanNivel,
  PlanOrigen,
  CreatePlanPayload,
  Entrenador,
  UnidadDuracion,
} from "../../../types/training"
import { entrenamientoService } from "../../../services/entrenamientoService"
import { iaService } from "../../../services/iaService"
import styles from "./CreatePlanPage.module.css"

interface CreatePlanPageProps {
  onBack: () => void
  onPlanCreated: (plan: PlanEntrenamiento) => void
}

const STEPS = [
  { id: "info", label: "Información General", icon: ClipboardList },
  { id: "details", label: "Detalles del Plan", icon: Target },
  { id: "review", label: "Revisión", icon: Check },
]

const OBJETIVO_OPTIONS = [
  { value: "Fuerza", label: "Fuerza" },
  { value: "Resistencia", label: "Resistencia" },
  { value: "Pérdida de peso", label: "Pérdida de peso" },
  { value: "Tonificación", label: "Tonificación" },
  { value: "Flexibilidad", label: "Flexibilidad" },
  { value: "Rehabilitación", label: "Rehabilitación" },
  { value: "Volumen muscular", label: "Volumen muscular" },
  { value: "Cardio", label: "Cardio" },
  { value: "Hipertrofia", label: "Hipertrofia" },
]

const NIVEL_OPTIONS = [
  { value: "PRINCIPIANTE", label: "Principiante" },
  { value: "INTERMEDIO", label: "Intermedio" },
  { value: "AVANZADO", label: "Avanzado" },
]

const DURACION_OPTIONS = [
  { value: "1", label: "1 semana" },
  { value: "2", label: "2 semanas" },
  { value: "4", label: "4 semanas" },
  { value: "6", label: "6 semanas" },
  { value: "8", label: "8 semanas" },
  { value: "12", label: "12 semanas" },
  { value: "16", label: "16 semanas" },
  { value: "24", label: "24 semanas" },
]

export default function CreatePlanPage({
  onBack,
  onPlanCreated,
}: CreatePlanPageProps) {
  const { setTitle } = useTopBar()
  const { persona } = usePersona()
  const [step, setStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [generatingIA, setGeneratingIA] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [entrenadores, setEntrenadores] = useState<Entrenador[]>([])
  const [loadingEntrenadores, setLoadingEntrenadores] = useState(true)

  const [form, setForm] = useState({
    objetivo: "",
    nivel: "INTERMEDIO" as PlanNivel,
    origen: "PROFESIONAL" as PlanOrigen,
    duracion: "4",
    unidadDuracion: "SEMANA" as UnidadDuracion,
    fechaInicio: new Date().toISOString().split("T")[0],
    observaciones: "",
    entId: 0,
  })

  useEffect(() => {
    setTitle("Crear Plan de Entrenamiento")
  }, [setTitle])

  useEffect(() => {
    personaService.getEntrenadores()
      .then(({ data }) => {
        setEntrenadores(data)
        if (data.length > 0) {
          setForm((prev) => ({ ...prev, entId: data[0].entId }))
        }
      })
      .catch(() => setEntrenadores([]))
      .finally(() => setLoadingEntrenadores(false))
  }, [])

  const update = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const fechaFin = (() => {
    if (!form.fechaInicio) return ""
    const d = new Date(form.fechaInicio)
    d.setDate(d.getDate() + parseInt(form.duracion) * 7)
    return d.toISOString().split("T")[0]
  })()

  const canProceedStep0 = form.objetivo.trim().length > 0 && (form.origen !== "IA" ? form.entId > 0 : true)
  const canProceedStep1 =
    form.fechaInicio.length > 0 && parseInt(form.duracion) > 0

  const handleSubmit = async () => {
    if (!persona) {
      setError("No se pudo identificar al usuario. Inicie sesión nuevamente.")
      return
    }
    try {
      setSubmitting(true)
      setError(null)

      if (form.origen === "IA") {
        setGeneratingIA(true)
        await iaService.getPlanEntrenamiento()
        setGeneratingIA(false)
      }

      const payload: CreatePlanPayload = {
        perId: persona.perId,
        plaOrigen: form.origen,
        ...(form.origen !== "IA" && { entId: form.entId }),
        plaObjetivo: form.objetivo,
        plaNivel: form.nivel,
        plaDuracion: parseInt(form.duracion),
        plaUnidadDuracion: form.unidadDuracion,
        plaFechaInicio: form.fechaInicio,
        plaFechaFin: fechaFin,
        plaObservaciones: form.observaciones || undefined,
      }
      const plan = await entrenamientoService.createPlan(payload)
      onPlanCreated(plan)
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al crear el plan")
    } finally {
      setSubmitting(false)
      setGeneratingIA(false)
    }
  }

  const entrenadorOptions = entrenadores.map((e) => ({
    value: String(e.entId),
    label: `${e.entProfesion} — ${e.entEspecialidad}`,
  }))

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={18} /> Volver
        </button>
      </div>

      <div className={styles.stepsBar}>
        {STEPS.map((s, i) => {
          const Icon = s.icon
          return (
            <div
              key={s.id}
              className={`${styles.stepIndicator} ${
                i === step
                  ? styles.stepActive
                  : i < step
                  ? styles.stepDone
                  : ""
              }`}
            >
              <div className={styles.stepCircle}>
                {i < step ? <Check size={16} /> : <Icon size={16} />}
              </div>
              <span className={styles.stepLabel}>{s.label}</span>
            </div>
          )
        })}
      </div>

      <Card padding="lg" className={styles.formCard}>
        {step === 0 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>
              <Target size={20} /> Información General
            </h2>
            <p className={styles.stepDesc}>
              Define el objetivo, nivel y entrenador del plan
            </p>

            <div className={styles.fieldGroup}>
              <Select
                label="Objetivo"
                value={form.objetivo}
                options={OBJETIVO_OPTIONS}
                onChange={(v) => update("objetivo", v)}
                placeholder="Seleccionar objetivo"
              />
            </div>

            <div className={styles.fieldRow}>
              <Select
                label="Nivel"
                value={form.nivel}
                options={NIVEL_OPTIONS}
                onChange={(v) => update("nivel", v)}
              />
              {form.origen !== "IA" && (
                <Select
                  label="Entrenador"
                  value={String(form.entId)}
                  options={entrenadorOptions}
                  onChange={(v) => update("entId", parseInt(v))}
                  placeholder={loadingEntrenadores ? "Cargando..." : "Seleccionar entrenador"}
                />
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.label}>Origen</label>
              <div className={styles.originToggle}>
                <button
                  className={`${styles.originBtn} ${
                    form.origen === "PROFESIONAL" ? styles.originBtnActive : ""
                  }`}
                  onClick={() => update("origen", "PROFESIONAL")}
                >
                  <Dumbbell size={16} /> Profesional
                </button>
                <button
                  className={`${styles.originBtn} ${
                    form.origen === "IA" ? styles.originBtnActive : ""
                  }`}
                  onClick={() => update("origen", "IA")}
                >
                  <Sparkles size={16} /> Generar con IA
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>
              <Calendar size={20} /> Detalles del Plan
            </h2>
            <p className={styles.stepDesc}>
              Configura la duración y fechas del plan
            </p>

            <div className={styles.fieldRow}>
              <Select
                label="Duración"
                value={form.duracion}
                options={DURACION_OPTIONS}
                onChange={(v) => update("duracion", v)}
              />
              <Input
                label="Fecha de inicio"
                type="date"
                value={form.fechaInicio}
                onChange={(e) => update("fechaInicio", e.target.value)}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.label}>Observaciones</label>
              <textarea
                className={styles.textarea}
                value={form.observaciones}
                onChange={(e) => update("observaciones", e.target.value)}
                placeholder="Notas adicionales sobre el plan..."
                rows={4}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>
              <Check size={20} /> Revisión del Plan
            </h2>
            <p className={styles.stepDesc}>
              Verifica la información antes de crear el plan
            </p>

            <div className={styles.reviewGrid}>
              <div className={styles.reviewItem}>
                <span className={styles.reviewLabel}>Objetivo</span>
                <span className={styles.reviewValue}>{form.objetivo}</span>
              </div>
              <div className={styles.reviewItem}>
                <span className={styles.reviewLabel}>Nivel</span>
                <span className={styles.reviewValue}>
                  {NIVEL_OPTIONS.find((o) => o.value === form.nivel)?.label}
                </span>
              </div>
              {form.origen !== "IA" && (
                <div className={styles.reviewItem}>
                  <span className={styles.reviewLabel}>Entrenador</span>
                  <span className={styles.reviewValue}>
                    {entrenadores.find((e) => e.entId === form.entId)
                      ? `${entrenadores.find((e) => e.entId === form.entId)!.entProfesion} — ${entrenadores.find((e) => e.entId === form.entId)!.entEspecialidad}`
                      : "No seleccionado"}
                  </span>
                </div>
              )}
              <div className={styles.reviewItem}>
                <span className={styles.reviewLabel}>Origen</span>
                <span className={styles.reviewValue}>
                  {form.origen === "IA" ? "Generado por IA" : "Profesional"}
                </span>
              </div>
              <div className={styles.reviewItem}>
                <span className={styles.reviewLabel}>Duración</span>
                <span className={styles.reviewValue}>
                  {form.duracion} {form.unidadDuracion === "SEMANA" ? "semanas" : "meses"}
                </span>
              </div>
              <div className={styles.reviewItem}>
                <span className={styles.reviewLabel}>Fecha inicio</span>
                <span className={styles.reviewValue}>{form.fechaInicio}</span>
              </div>
              <div className={styles.reviewItem}>
                <span className={styles.reviewLabel}>Fecha fin</span>
                <span className={styles.reviewValue}>{fechaFin}</span>
              </div>
            </div>

            {form.observaciones && (
              <div className={styles.reviewObservaciones}>
                <span className={styles.reviewLabel}>Observaciones</span>
                <p className={styles.reviewObsText}>{form.observaciones}</p>
              </div>
            )}
          </div>
        )}

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.actions}>
          {step > 0 && (
            <Button
              variant="ghost"
              onClick={() => setStep(step - 1)}
            >
              Anterior
            </Button>
          )}
          <div className={styles.actionsRight}>
            <Button variant="ghost" onClick={onBack}>
              Cancelar
            </Button>
            {step < STEPS.length - 1 ? (
              <Button
                variant="primary"
                icon={<ArrowRight size={16} />}
                disabled={
                  (step === 0 && !canProceedStep0) ||
                  (step === 1 && !canProceedStep1)
                }
                onClick={() => setStep(step + 1)}
              >
                Siguiente
              </Button>
            ) : (
              <Button
                variant="primary"
                icon={form.origen === "IA" && generatingIA ? <Loader2 size={16} className={styles.iaSpin} /> : <Check size={16} />}
                loading={submitting}
                onClick={handleSubmit}
              >
                {form.origen === "IA" && generatingIA ? "Generando con IA..." : "Crear Plan"}
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
