import { useState, useEffect, useCallback } from "react"
import {
  ArrowLeft,
  Calendar,
  Dumbbell,
  Play,
  Plus,
  Sparkles,
  Trash2,
  Clock,
  MoreVertical,
  GripVertical,
} from "lucide-react"
import Button from "../../ui/Button"
import Badge from "../../ui/Badge"
import Card from "../../ui/Card"
import Modal from "../../ui/Modal"
import Select from "../../ui/Select"
import Input from "../../ui/Input"
import EmptyState from "../../ui/EmptyState"
import { useTopBar } from "../../../contexts/TopBarContext"
import { entrenamientoService } from "../../../services/entrenamientoService"
import type {
  PlanEntrenamiento,
  Rutina,
  EjercicioGrupoMuscular,
  CreateRutinaPayload,
} from "../../../types/training"
import { DIA_SEMANA_OPTIONS } from "../../../types/training"
import styles from "./PlanDetailPage.module.css"

interface PlanDetailPageProps {
  planId: number
  onBack: () => void
  onEditPlan: (id: number) => void
  onSelectRoutine: (planId: number, routineId: number) => void
  onExecuteRoutine: (planId: number, routineId: number) => void
  onViewExercises: () => void
  onRoutineSaved: (planId: number, rutina: Rutina) => void
}

const ESTADO_COLORS: Record<string, "success" | "warning" | "error" | "info" | "neutral"> = {
  ACTIVO: "success",
  PENDIENTE: "info",
  PENDIENTE_APROBACION: "warning",
  FINALIZADO: "neutral",
  SUSPENDIDO: "warning",
}

const MUSCLE_COLORS: Record<string, string> = {
  PECHO: "#EF4444", Pecho: "#EF4444",
  ESPALDA: "#3B82F6", Espalda: "#3B82F6",
  PIERNAS: "#22C55E", Pierna: "#22C55E", Piernas: "#22C55E",
  HOMBROS: "#F59E0B", Hombro: "#F59E0B", Hombros: "#F59E0B",
  BRAZOS: "#8B5CF6", Brazo: "#8B5CF6", Brazos: "#8B5CF6",
  ABDOMEN: "#EC4899", Abdomen: "#EC4899",
  GLUTEOS: "#14B8A6", Gluteo: "#14B8A6", Glúteos: "#14B8A6",
  FULL_BODY: "#6366F1", FullBody: "#6366F1",
  CARDIO: "#F97316", Cardio: "#F97316",
}

const MUSCLE_LABELS: Record<string, string> = {
  PECHO: "Pecho", Pecho: "Pecho",
  ESPALDA: "Espalda", Espalda: "Espalda",
  PIERNAS: "Piernas", Pierna: "Pierna",
  HOMBROS: "Hombros", Hombro: "Hombro",
  BRAZOS: "Brazos", Brazo: "Brazo",
  ABDOMEN: "Abdomen", Abdomen: "Abdomen",
  GLUTEOS: "Glúteos", Gluteo: "Glúteo", Glúteos: "Glúteos",
  FULL_BODY: "Full Body", FullBody: "Full Body",
  CARDIO: "Cardio", Cardio: "Cardio",
}

export default function PlanDetailPage({
  planId,
  onBack,
  onEditPlan,
  onSelectRoutine,
  onExecuteRoutine,
  onRoutineSaved,
}: PlanDetailPageProps) {
  const { setTitle } = useTopBar()
  const [plan, setPlan] = useState<PlanEntrenamiento | null>(null)
  const [rutinas, setRutinas] = useState<Rutina[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateRutina, setShowCreateRutina] = useState(false)
  const [openMenuId, setOpenMenuId] = useState<number | null>(null)

  const [newRutina, setNewRutina] = useState({
    nombre: "",
    diaSemana: "lunes",
    grupoMuscular: "Pecho" as EjercicioGrupoMuscular,
    observacion: "",
  })

  useEffect(() => {
    if (plan) {
      setTitle(plan.plaObjetivo, `${plan.plaEstado} · ${plan.plaNivel}`)
    } else {
      setTitle("Detalle del Plan")
    }
  }, [plan, setTitle])

  const fetchPlan = useCallback(async () => {
    try {
      setLoading(true)
      const planData = await entrenamientoService.getPlanById(planId)
      setPlan(planData)

      try {
        const rutinasData = await entrenamientoService.getRutinasByPlan(planId)
        setRutinas(rutinasData)
      } catch {
        setRutinas([])
      }
    } catch (err) {
      console.error("Error loading plan:", err)
    } finally {
      setLoading(false)
    }
  }, [planId])

  useEffect(() => {
    fetchPlan()
  }, [fetchPlan])

  const handleCreateRutina = async () => {
    try {
      const payload: CreateRutinaPayload = {
        plaId: planId,
        nombre: newRutina.nombre,
        diaSemana: newRutina.diaSemana,
        grupoMuscular: newRutina.grupoMuscular,
        observacion: newRutina.observacion || undefined,
      }
      const created = await entrenamientoService.createRutina(payload)
      setRutinas((prev) => [...prev, created])
      setShowCreateRutina(false)
      setNewRutina({
        nombre: "",
        diaSemana: "lunes",
        grupoMuscular: "Pecho",
        observacion: "",
      })
      onRoutineSaved(planId, created)
    } catch (err) {
      console.error("Error creating routine:", err)
    }
  }

  const handleDeleteRutina = async (rutinaId: number) => {
    if (!confirm("¿Eliminar esta rutina?")) return
    try {
      await entrenamientoService.deleteRutina(rutinaId)
      setRutinas((prev) => prev.filter((r) => r.id !== rutinaId))
      setOpenMenuId(null)
    } catch (err) {
      console.error("Error deleting routine:", err)
    }
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeletonHeader} />
        <div className={styles.skeletonBody} />
      </div>
    )
  }

  if (!plan) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={18} /> Volver
        </button>
        <EmptyState
          icon={<Dumbbell size={48} />}
          title="Plan no encontrado"
          description="El plan que buscas no existe o fue eliminado"
          actionLabel="Volver al listado"
          onAction={onBack}
        />
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={18} /> Volver al listado
        </button>
        <div className={styles.headerMain}>
          <div className={styles.headerInfo}>
            <div className={styles.headerBadges}>
              <Badge variant={ESTADO_COLORS[plan.plaEstado] || "neutral"} size="sm" dot>
                {plan.plaEstado}
              </Badge>
              <Badge variant="neutral" size="sm">{plan.plaNivel}</Badge>
              <Badge
                variant={plan.plaOrigen === "IA" ? "info" : "primary"}
                size="sm"
              >
                {plan.plaOrigen === "IA" ? (
                  <><Sparkles size={12} /> IA</>
                ) : (
                  "Profesional"
                )}
              </Badge>
            </div>
          </div>
          <div className={styles.headerActions}>
            <Button variant="secondary" onClick={() => onEditPlan(planId)}>
              Editar Plan
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <Calendar size={18} className={styles.infoIcon} />
            <div className={styles.infoText}>
              <span className={styles.infoLabel}>Período</span>
              <span className={styles.infoValue}>
                {plan.plaFechaInicio} — {plan.plaFechaFin}
              </span>
            </div>
          </div>
          <div className={styles.infoCard}>
            <Clock size={18} className={styles.infoIcon} />
            <div className={styles.infoText}>
              <span className={styles.infoLabel}>Duración</span>
              <span className={styles.infoValue}>
                {plan.plaDuracion} {plan.plaUnidadDuracion === "SEMANA" ? "semanas" : "meses"}
              </span>
            </div>
          </div>
        <div className={styles.infoCard}>
          <Dumbbell size={18} className={styles.infoIcon} />
          <div className={styles.infoText}>
            <span className={styles.infoLabel}>Rutinas</span>
            <span className={styles.infoValue}>{rutinas.length}</span>
          </div>
        </div>
        {plan.profesionalNombre && (
          <div className={styles.infoCard}>
            <Sparkles size={18} className={styles.infoIcon} />
            <div className={styles.infoText}>
              <span className={styles.infoLabel}>Profesional</span>
              <span className={styles.infoValue}>{plan.profesionalNombre}</span>
            </div>
          </div>
        )}
      </div>

      {plan.plaObservaciones && (
        <div className={styles.observationsBox}>
          <span className={styles.obsLabel}>Observaciones</span>
          <p className={styles.obsText}>{plan.plaObservaciones}</p>
        </div>
      )}

      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>
          Rutinas ({rutinas.length})
        </h2>
        <Button
          variant="primary"
          size="sm"
          icon={<Plus size={14} />}
          onClick={() => setShowCreateRutina(true)}
        >
          Nueva Rutina
        </Button>
      </div>

      {rutinas.length === 0 ? (
        <div className={styles.emptyRutinas}>
          <EmptyState
            icon={<Dumbbell size={40} />}
            title="Sin rutinas"
            description="Agrega rutinas para organizar los ejercicios por día"
            actionLabel="Crear Rutina"
            onAction={() => setShowCreateRutina(true)}
          />
        </div>
      ) : (
        <div className={styles.rutinasList}>
          {rutinas.map((rutina) => (
            <div key={rutina.id} className={styles.rutinaCard}>
              <div className={styles.rutinaHeader}>
                <div className={styles.rutinaDragHandle}>
                  <GripVertical size={16} />
                </div>
                <div className={styles.rutinaInfo}>
                  <span className={styles.rutinaName}>{rutina.nombre}</span>
                  <div className={styles.rutinaMeta}>
                    <span
                      className={styles.muscleTag}
                      style={{
                        background: (MUSCLE_COLORS[rutina.grupoMuscular] || "#6366F1") + "18",
                        color: MUSCLE_COLORS[rutina.grupoMuscular] || "#6366F1",
                      }}
                    >
                      {MUSCLE_LABELS[rutina.grupoMuscular] || rutina.grupoMuscular}
                    </span>
                    <span className={styles.rutinaDay}>
                      {rutina.diaSemana.charAt(0).toUpperCase() +
                        rutina.diaSemana.slice(1)}
                    </span>
                    {rutina.ejercicios && (
                      <span className={styles.rutinaExercises}>
                        {rutina.ejercicios.length} ejercicio{rutina.ejercicios.length !== 1 ? "s" : ""}
                      </span>
                    )}
                  </div>
                </div>
                <div className={styles.rutinaActions}>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<Play size={14} />}
                    onClick={() => onExecuteRoutine(planId, rutina.id)}
                  >
                    Ejecutar
                  </Button>
                  <div className={styles.rutinaMenuWrap}>
                    <button
                      className={styles.menuBtn}
                      onClick={() =>
                        setOpenMenuId(
                          openMenuId === rutina.id ? null : rutina.id
                        )
                      }
                    >
                      <MoreVertical size={16} />
                    </button>
                    {openMenuId === rutina.id && (
                      <div className={styles.dropdown}>
                        <button
                          className={styles.dropdownItem}
                          onClick={() => {
                            onSelectRoutine(planId, rutina.id)
                            setOpenMenuId(null)
                          }}
                        >
                          Ver ejercicios
                        </button>
                        <button
                          className={`${styles.dropdownItem} ${styles.dropdownDanger}`}
                          onClick={() => handleDeleteRutina(rutina.id)}
                        >
                          <Trash2 size={14} /> Eliminar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {rutina.observacion && (
                <p className={styles.rutinaObs}>{rutina.observacion}</p>
              )}
              {rutina.ejercicios && rutina.ejercicios.length > 0 && (
                <div className={styles.miniExerciseList}>
                  {rutina.ejercicios.slice(0, 4).map((ej, idx) => (
                    <div key={ej.rut_eje_id || idx} className={styles.miniExercise}>
                      <span className={styles.miniExName}>
                        {ej.ejercicio?.nombre || `Ejercicio ${idx + 1}`}
                      </span>
                      <span className={styles.miniExDetail}>
                        {ej.rut_eje_series}×{ej.rut_eje_repeticiones}
                      </span>
                    </div>
                  ))}
                  {rutina.ejercicios.length > 4 && (
                    <span className={styles.moreExercises}>
                      +{rutina.ejercicios.length - 4} más
                    </span>
                  )}
                </div>
              )}
              <button
                className={styles.viewDetailBtn}
                onClick={() => onSelectRoutine(planId, rutina.id)}
              >
                Ver detalle completo →
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={showCreateRutina}
        onClose={() => setShowCreateRutina(false)}
        title="Nueva Rutina"
        size="md"
        footer={
          <div className={styles.modalActions}>
            <Button variant="ghost" onClick={() => setShowCreateRutina(false)}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={handleCreateRutina}
              disabled={!newRutina.nombre.trim()}
            >
              Crear Rutina
            </Button>
          </div>
        }
      >
        <div className={styles.modalForm}>
          <Input
            label="Nombre de la rutina"
            value={newRutina.nombre}
            onChange={(e) =>
              setNewRutina((p) => ({ ...p, nombre: e.target.value }))
            }
            placeholder="Ej: Push Day, Día de piernas..."
          />
          <div className={styles.modalRow}>
            <Select
              label="Día de la semana"
              value={newRutina.diaSemana}
              options={DIA_SEMANA_OPTIONS}
              onChange={(v) =>
                setNewRutina((p) => ({ ...p, diaSemana: v }))
              }
            />
            <Select
              label="Grupo muscular"
              value={newRutina.grupoMuscular}
              options={Object.entries(MUSCLE_LABELS).map(([k, v]) => ({
                value: k,
                label: v,
              }))}
              onChange={(v) =>
                setNewRutina((p) => ({
                  ...p,
                  grupoMuscular: v as EjercicioGrupoMuscular,
                }))
              }
            />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Observaciones</label>
            <textarea
              className={styles.textarea}
              value={newRutina.observacion}
              onChange={(e) =>
                setNewRutina((p) => ({
                  ...p,
                  observacion: e.target.value,
                }))
              }
              placeholder="Notas sobre la rutina..."
              rows={3}
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}
