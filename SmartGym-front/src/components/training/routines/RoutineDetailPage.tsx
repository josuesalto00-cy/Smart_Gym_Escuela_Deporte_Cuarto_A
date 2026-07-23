import { useState, useEffect, useCallback } from "react"
import {
  ArrowLeft,
  Play,
  Plus,
  Trash2,
  GripVertical,
  Clock,
  Dumbbell,
  ChevronUp,
  ChevronDown,
  Edit3,
  Search,
  PlusCircle,
} from "lucide-react"
import Button from "../../ui/Button"
import Badge from "../../ui/Badge"
import Card from "../../ui/Card"
import Modal from "../../ui/Modal"
import Input from "../../ui/Input"
import Select from "../../ui/Select"
import EmptyState from "../../ui/EmptyState"
import { useTopBar } from "../../../contexts/TopBarContext"
import { entrenamientoService } from "../../../services/entrenamientoService"
import type {
  Rutina,
  RutinaEjercicio,
  Ejercicio,
  EjercicioGrupoMuscular,
  CreateRutinaEjercicioPayload,
  MUSCLE_GROUP_LABELS,
} from "../../../types/training"
import styles from "./RoutineDetailPage.module.css"

interface RoutineDetailPageProps {
  planId: number
  routineId: number
  onBack: () => void
  onExecute: (routineId: number) => void
  onSaved: (rutina: Rutina) => void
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

export default function RoutineDetailPage({
  planId,
  routineId,
  onBack,
  onExecute,
  onSaved,
}: RoutineDetailPageProps) {
  const { setTitle } = useTopBar()
  const [rutina, setRutina] = useState<Rutina | null>(null)
  const [ejercicios, setEjercicios] = useState<RutinaEjercicio[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddExercise, setShowAddExercise] = useState(false)
  const [exerciseSearch, setExerciseSearch] = useState("")
  const [exerciseFilter, setExerciseFilter] = useState("")
  const [allExercises, setAllExercises] = useState<Ejercicio[]>([])
  const [openMenuId, setOpenMenuId] = useState<number | null>(null)
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [selectedExercise, setSelectedExercise] = useState<Ejercicio | null>(null)
  const [formSeries, setFormSeries] = useState(3)
  const [formReps, setFormReps] = useState(12)
  const [formPeso, setFormPeso] = useState("")
  const [formDescanso, setFormDescanso] = useState(60)
  const [formObservacion, setFormObservacion] = useState("")

  useEffect(() => {
    if (rutina) {
      const muscleLabel = MUSCLE_LABELS[rutina.grupoMuscular] || rutina.grupoMuscular
      const dayLabel = rutina.diaSemana.charAt(0).toUpperCase() + rutina.diaSemana.slice(1)
      setTitle(rutina.nombre, `${muscleLabel} · ${dayLabel}`)
    } else {
      setTitle("Detalle de Rutina")
    }
  }, [rutina, setTitle])

  const fetchRoutine = useCallback(async () => {
    try {
      setLoading(true)
      const data = await entrenamientoService.getRutinaById(planId, routineId)
      setRutina(data)
      setEjercicios(data.ejercicios || [])
    } catch (err) {
      console.error("Error loading routine:", err)
    } finally {
      setLoading(false)
    }
  }, [planId, routineId])

  useEffect(() => {
    fetchRoutine()
  }, [fetchRoutine])

  const fetchExercises = useCallback(async () => {
    try {
      const data = await entrenamientoService.getEjercicios({
        grupo_muscular: exerciseFilter || undefined,
        buscar: exerciseSearch || undefined,
      })
      setAllExercises(data)
    } catch (err) {
      console.error("Error loading exercises:", err)
    }
  }, [exerciseFilter, exerciseSearch])

  useEffect(() => {
    if (showAddExercise) fetchExercises()
  }, [showAddExercise, fetchExercises])

  const handleAddExercise = async (ejercicio: Ejercicio) => {
    try {
      const payload: CreateRutinaEjercicioPayload = {
        rut_id: routineId,
        eje_id: ejercicio.id,
        rut_eje_series: formSeries,
        rut_eje_repeticiones: formReps,
        rut_eje_peso: formPeso ? parseFloat(formPeso) : undefined,
        rut_eje_descanso_seg: formDescanso,
        rut_eje_orden: ejercicios.length + 1,
        rut_eje_observacion: formObservacion || undefined,
      }
      const created = await entrenamientoService.addEjercicioToRutina(payload)
      console.log('[Rutina] Ejercicio creado:', created)
      resetForm()
      setShowAddExercise(false)
      await fetchRoutine()
    } catch (err) {
      console.error("Error adding exercise:", err)
    }
  }

  const resetForm = () => {
    setSelectedExercise(null)
    setFormSeries(3)
    setFormReps(12)
    setFormPeso("")
    setFormDescanso(60)
    setFormObservacion("")
  }

  const handleSelectExercise = (ejercicio: Ejercicio) => {
    setSelectedExercise(ejercicio)
  }

  const handleCloseModal = () => {
    resetForm()
    setShowAddExercise(false)
  }

  const handleRemoveExercise = async (rutEjeId: number) => {
    if (!confirm("¿Eliminar este ejercicio de la rutina?")) return
    try {
      await entrenamientoService.removeEjercicioFromRutina(rutEjeId)
      setEjercicios((prev) => prev.filter((e) => e.rut_eje_id !== rutEjeId))
      setOpenMenuId(null)
    } catch (err) {
      console.error("Error removing exercise:", err)
    }
  }

  const handleReorder = (index: number, direction: "up" | "down") => {
    setEjercicios((prev) => {
      const next = [...prev]
      const targetIdx = direction === "up" ? index - 1 : index + 1
      if (targetIdx < 0 || targetIdx >= next.length) return prev
      ;[next[index], next[targetIdx]] = [next[targetIdx], next[index]]
      return next.map((e, i) => ({ ...e, rut_eje_orden: i + 1 }))
    })
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeletonBlock} style={{ height: 60 }} />
        <div className={styles.skeletonBlock} style={{ height: 300 }} />
      </div>
    )
  }

  if (!rutina) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={18} /> Volver
        </button>
        <EmptyState
          icon={<Dumbbell size={48} />}
          title="Rutina no encontrada"
          description="Esta rutina no existe o fue eliminada"
          actionLabel="Volver"
          onAction={onBack}
        />
      </div>
    )
  }

  const filteredAvailable = allExercises.filter(
    (e) => !ejercicios.some((ej) => ej.eje_id === e.id)
  )

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={18} /> Volver al plan
        </button>
        <div className={styles.headerMain}>
          <div className={styles.headerInfo}>
            <div className={styles.headerMeta}>
              <span
                className={styles.muscleTag}
                style={{
                  background:
                    (MUSCLE_COLORS[rutina.grupoMuscular] || "#6366F1") +
                    "18",
                  color: MUSCLE_COLORS[rutina.grupoMuscular] || "#6366F1",
                }}
              >
                {MUSCLE_LABELS[rutina.grupoMuscular] ||
                  rutina.grupoMuscular}
              </span>
              <span className={styles.dayLabel}>
                <Clock size={14} />{" "}
                {rutina.diaSemana.charAt(0).toUpperCase() +
                  rutina.diaSemana.slice(1)}
              </span>
            </div>
          </div>
          <div className={styles.headerActions}>
            <Button
              variant="primary"
              icon={<Play size={16} />}
              onClick={() => onExecute(routineId)}
            >
              Ejecutar Rutina
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.timelineHeader}>
        <div className={styles.timelineLine} />
        <div className={styles.timelineTitle}>
          <Dumbbell size={18} />
          <span>Ejercicios ({ejercicios.length})</span>
        </div>
        <Button
          variant="secondary"
          size="sm"
          icon={<Plus size={14} />}
          onClick={() => setShowAddExercise(true)}
        >
          Agregar
        </Button>
      </div>

      {ejercicios.length === 0 ? (
        <div className={styles.emptyExercises}>
          <EmptyState
            icon={<Dumbbell size={40} />}
            title="Sin ejercicios"
            description="Agrega ejercicios para completar esta rutina"
            actionLabel="Agregar Ejercicio"
            onAction={() => setShowAddExercise(true)}
          />
        </div>
      ) : (
        <div className={styles.timelineList}>
          {ejercicios.map((ej, index) => (
            <div key={ej.rut_eje_id} className={styles.timelineItem}>
              <div className={styles.timelineDotWrap}>
                <div
                  className={styles.timelineDot}
                  style={{
                    background:
                      MUSCLE_COLORS[
                        rutina.grupoMuscular
                      ] || "#6366F1",
                  }}
                />
                {index < ejercicios.length - 1 && (
                  <div className={styles.timelineConnector} />
                )}
              </div>

              <div className={styles.exerciseCard}>
                <div className={styles.exerciseHeader}>
                  <div className={styles.exerciseOrder}>
                    <span className={styles.orderNumber}>{index + 1}</span>
                  </div>
                  <div className={styles.exerciseInfo}>
                    <span className={styles.exerciseName}>
                      {ej.ejercicio?.nombre || `Ejercicio ${index + 1}`}
                    </span>
                    <span className={styles.exerciseMuscle}>
                      {MUSCLE_LABELS[ej.ejercicio?.grupoMuscular] ||
                        ej.ejercicio?.grupoMuscular}
                    </span>
                  </div>
                  <div className={styles.exerciseActions}>
                    <button
                      className={styles.menuBtn}
                      onClick={() =>
                        setOpenMenuId(
                          openMenuId === ej.rut_eje_id
                            ? null
                            : ej.rut_eje_id
                        )
                      }
                    >
                      <Edit3 size={14} />
                    </button>
                    {openMenuId === ej.rut_eje_id && (
                      <div className={styles.dropdown}>
                        <button
                          className={`${styles.dropdownItem} ${styles.dropdownDanger}`}
                          onClick={() =>
                            handleRemoveExercise(ej.rut_eje_id)
                          }
                        >
                          <Trash2 size={14} /> Eliminar
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className={styles.exerciseParams}>
                  <div className={styles.param}>
                    <span className={styles.paramValue}>{ej.rut_eje_series}</span>
                    <span className={styles.paramLabel}>Series</span>
                  </div>
                  <div className={styles.paramDivider} />
                  <div className={styles.param}>
                    <span className={styles.paramValue}>
                      {ej.rut_eje_repeticiones}
                    </span>
                    <span className={styles.paramLabel}>Reps</span>
                  </div>
                  <div className={styles.paramDivider} />
                  <div className={styles.param}>
                    <span className={styles.paramValue}>
                      {ej.rut_eje_peso ? `${ej.rut_eje_peso}kg` : "—"}
                    </span>
                    <span className={styles.paramLabel}>Peso</span>
                  </div>
                  <div className={styles.paramDivider} />
                  <div className={styles.param}>
                    <span className={styles.paramValue}>
                      {ej.rut_eje_descanso_seg}s
                    </span>
                    <span className={styles.paramLabel}>Descanso</span>
                  </div>
                  {ej.rut_eje_tiempo_min && (
                    <>
                      <div className={styles.paramDivider} />
                      <div className={styles.param}>
                        <span className={styles.paramValue}>
                          {ej.rut_eje_tiempo_min}min
                        </span>
                        <span className={styles.paramLabel}>Tiempo</span>
                      </div>
                    </>
                  )}
                </div>

                {ej.rut_eje_observacion && (
                  <p className={styles.exerciseObs}>{ej.rut_eje_observacion}</p>
                )}

                <div className={styles.reorderBtns}>
                  <button
                    className={styles.reorderBtn}
                    disabled={index === 0}
                    onClick={() => handleReorder(index, "up")}
                  >
                    <ChevronUp size={14} />
                  </button>
                  <button
                    className={styles.reorderBtn}
                    disabled={index === ejercicios.length - 1}
                    onClick={() => handleReorder(index, "down")}
                  >
                    <ChevronDown size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={showAddExercise}
        onClose={handleCloseModal}
        title={selectedExercise ? `Configurar: ${selectedExercise.nombre}` : "Agregar Ejercicio"}
        size="lg"
      >
        {selectedExercise ? (
          <div className={styles.exerciseForm}>
            <div className={styles.formExercisePreview}>
              {selectedExercise.imagen ? (
                <img src={selectedExercise.imagen} alt={selectedExercise.nombre} className={styles.formExerciseImg} />
              ) : (
                <div className={styles.formExerciseImgPlaceholder}>
                  <Dumbbell size={24} />
                </div>
              )}
              <div className={styles.formExerciseInfo}>
                <span className={styles.formExerciseName}>{selectedExercise.nombre}</span>
                <span
                  className={styles.formExerciseMuscle}
                  style={{
                    background: (MUSCLE_COLORS[selectedExercise.grupoMuscular] || "#6366F1") + "18",
                    color: MUSCLE_COLORS[selectedExercise.grupoMuscular] || "#6366F1",
                  }}
                >
                  {MUSCLE_LABELS[selectedExercise.grupoMuscular] || selectedExercise.grupoMuscular}
                </span>
              </div>
              <button className={styles.formBackBtn} onClick={() => setSelectedExercise(null)}>
                <ArrowLeft size={14} /> Cambiar
              </button>
            </div>

            <div className={styles.formDivider} />

            <div className={styles.formGrid}>
              <div className={styles.formField}>
                <label className={styles.formLabel}>Series</label>
                <input
                  type="number"
                  className={styles.formInput}
                  value={formSeries}
                  min={1}
                  max={10}
                  onChange={(e) => setFormSeries(parseInt(e.target.value) || 1)}
                />
              </div>
              <div className={styles.formField}>
                <label className={styles.formLabel}>Repeticiones</label>
                <input
                  type="number"
                  className={styles.formInput}
                  value={formReps}
                  min={1}
                  max={100}
                  onChange={(e) => setFormReps(parseInt(e.target.value) || 1)}
                />
              </div>
              <div className={styles.formField}>
                <label className={styles.formLabel}>Peso (kg)</label>
                <input
                  type="number"
                  className={styles.formInput}
                  value={formPeso}
                  min={0}
                  step={0.5}
                  placeholder="Opcional"
                  onChange={(e) => setFormPeso(e.target.value)}
                />
              </div>
              <div className={styles.formField}>
                <label className={styles.formLabel}>Descanso (seg)</label>
                <input
                  type="number"
                  className={styles.formInput}
                  value={formDescanso}
                  min={0}
                  step={15}
                  onChange={(e) => setFormDescanso(parseInt(e.target.value) || 0)}
                />
              </div>
            </div>

            <div className={styles.formFieldFull}>
              <label className={styles.formLabel}>Observación (opcional)</label>
              <input
                type="text"
                className={styles.formInput}
                value={formObservacion}
                placeholder="Ej: Aumentar peso si se completa fácil"
                onChange={(e) => setFormObservacion(e.target.value)}
              />
            </div>

            <div className={styles.formActions}>
              <Button variant="ghost" onClick={() => setSelectedExercise(null)}>
                Volver
              </Button>
              <Button
                variant="primary"
                icon={<Plus size={16} />}
                onClick={() => handleAddExercise(selectedExercise)}
              >
                Agregar Ejercicio
              </Button>
            </div>
          </div>
        ) : (
          <div className={styles.addExerciseContent}>
            <div className={styles.exerciseSearchBar}>
              <div className={styles.searchInputWrapper}>
                <Search size={16} className={styles.searchIcon} />
                <input
                  className={styles.searchInput}
                  value={exerciseSearch}
                  onChange={(e) => setExerciseSearch(e.target.value)}
                  placeholder="Buscar ejercicio por nombre..."
                />
                {exerciseSearch && (
                  <button
                    className={styles.searchClear}
                    onClick={() => setExerciseSearch("")}
                  >
                    ×
                  </button>
                )}
              </div>
              <Select
                label=""
                value={exerciseFilter}
                options={[
                  { value: "", label: "Todos los grupos" },
                  ...Object.entries(MUSCLE_LABELS).map(([k, v]) => ({
                    value: k,
                    label: v,
                  })),
                ]}
                onChange={setExerciseFilter}
              />
            </div>

            <div className={styles.exerciseDivider} />

            <div className={styles.exerciseResultInfo}>
              <Dumbbell size={14} />
              <span>
                {filteredAvailable.length} ejercicio{filteredAvailable.length !== 1 ? "s" : ""} disponible{filteredAvailable.length !== 1 ? "s" : ""}
              </span>
            </div>

            <div className={styles.exerciseGrid}>
              {filteredAvailable.map((ej) => {
                const muscleColor = MUSCLE_COLORS[ej.grupoMuscular] || "#6366F1"
                return (
                  <button
                    key={ej.id}
                    className={styles.exercisePickCard}
                    onClick={() => handleSelectExercise(ej)}
                  >
                    {ej.imagen ? (
                      <img
                        src={ej.imagen}
                        alt={ej.nombre}
                        className={styles.pickImage}
                      />
                    ) : (
                      <div className={styles.pickImagePlaceholder}>
                        <Dumbbell size={18} />
                      </div>
                    )}
                    <div className={styles.pickInfo}>
                      <span className={styles.pickName}>{ej.nombre}</span>
                      <div className={styles.pickTags}>
                        <span
                          className={styles.pickMuscle}
                          style={{
                            background: muscleColor + "18",
                            color: muscleColor,
                          }}
                        >
                          {MUSCLE_LABELS[ej.grupoMuscular] || ej.grupoMuscular}
                        </span>
                        <span className={styles.pickType}>
                          {ej.tipo || "General"}
                        </span>
                      </div>
                    </div>
                    <div className={styles.pickAction}>
                      <PlusCircle size={16} className={styles.pickPlusIcon} />
                      <span>Seleccionar</span>
                    </div>
                  </button>
                )
              })}
              {filteredAvailable.length === 0 && (
                <div className={styles.noExercises}>
                  <Dumbbell size={32} />
                  <p>No se encontraron ejercicios</p>
                  <span>Intenta con otros filtros o términos de búsqueda</span>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
