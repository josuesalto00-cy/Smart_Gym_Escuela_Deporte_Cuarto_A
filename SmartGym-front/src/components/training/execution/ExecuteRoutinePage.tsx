import { useState, useEffect, useCallback, useRef } from "react"
import {
  ArrowLeft,
  Play,
  Pause,
  Check,
  Clock,
  Dumbbell,
  SkipForward,
  Trophy,
  RotateCcw,
  Flame,
} from "lucide-react"
import Button from "../../ui/Button"
import Badge from "../../ui/Badge"
import Card from "../../ui/Card"
import { entrenamientoService } from "../../../services/entrenamientoService"
import type {
  Rutina,
  RutinaEjercicio,
  EjercicioEstado,
} from "../../../types/training"
import styles from "./ExecuteRoutinePage.module.css"

interface ExecuteRoutinePageProps {
  planId: number
  routineId: number
  onBack: () => void
  onFinish: () => void
}

interface SetExecution {
  series: number
  repeticiones: number
  peso: number | null
  completado: boolean
  estado: EjercicioEstado
}

interface ExerciseState {
  ejercicio: RutinaEjercicio
  sets: SetExecution[]
  completado: boolean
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

export default function ExecuteRoutinePage({
  planId,
  routineId,
  onBack,
  onFinish,
}: ExecuteRoutinePageProps) {
  const [rutina, setRutina] = useState<Rutina | null>(null)
  const [loading, setLoading] = useState(true)
  const [exercises, setExercises] = useState<ExerciseState[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerSeconds, setTimerSeconds] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [totalSetsDone, setTotalSetsDone] = useState(0)
  const [totalSetsTotal, setTotalSetsTotal] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const fetchRoutine = useCallback(async () => {
    try {
      setLoading(true)
      const data = await entrenamientoService.getRutinaById(planId, routineId)
      setRutina(data)
      const ejercicios = data.ejercicios || []
      const exerciseStates: ExerciseState[] = ejercicios.map((ej) => ({
        ejercicio: ej,
        sets: Array.from({ length: ej.rut_eje_series }, () => ({
          series: ej.rut_eje_series,
          repeticiones: ej.rut_eje_repeticiones,
          peso: ej.rut_eje_peso,
          completado: false,
          estado: "PENDIENTE" as EjercicioEstado,
        })),
        completado: false,
      }))
      setExercises(exerciseStates)
      const totalS = exerciseStates.reduce(
        (sum, e) => sum + e.sets.length,
        0
      )
      setTotalSetsTotal(totalS)
    } catch (err) {
      console.error("Error loading routine:", err)
    } finally {
      setLoading(false)
    }
  }, [planId, routineId])

  useEffect(() => {
    fetchRoutine()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [fetchRoutine])

  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((s) => s + 1)
      }, 1000)
    } else {
      if (timerRef.current) clearInterval(timerRef.current)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [timerRunning])

  const currentExercise = exercises[currentIdx]
  const progress = totalSetsTotal > 0 ? (totalSetsDone / totalSetsTotal) * 100 : 0

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
  }

  const toggleTimer = () => setTimerRunning(!timerRunning)

  const completeSet = (setIdx: number) => {
    setExercises((prev) => {
      const next = [...prev]
      const ex = { ...next[currentIdx] }
      const sets = [...ex.sets]
      sets[setIdx] = { ...sets[setIdx], completado: true, estado: "COMPLETADO" }
      ex.sets = sets
      ex.completado = sets.every((s) => s.completado)
      next[currentIdx] = ex
      return next
    })
    setTotalSetsDone((s) => s + 1)
  }

  const updateSetPeso = (setIdx: number, peso: number | null) => {
    setExercises((prev) => {
      const next = [...prev]
      const ex = { ...next[currentIdx] }
      const sets = [...ex.sets]
      sets[setIdx] = { ...sets[setIdx], peso }
      ex.sets = sets
      next[currentIdx] = ex
      return next
    })
  }

  const updateSetReps = (setIdx: number, reps: number) => {
    setExercises((prev) => {
      const next = [...prev]
      const ex = { ...next[currentIdx] }
      const sets = [...ex.sets]
      sets[setIdx] = { ...sets[setIdx], repeticiones: reps }
      ex.sets = sets
      next[currentIdx] = ex
      return next
    })
  }

  const skipExercise = () => {
    if (currentIdx < exercises.length - 1) {
      setCurrentIdx(currentIdx + 1)
    }
  }

  const handleFinish = () => {
    setCompleted(true)
    setTimerRunning(false)
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeletonBlock} style={{ height: 80 }} />
        <div className={styles.skeletonBlock} style={{ height: 200 }} />
      </div>
    )
  }

  if (!rutina || exercises.length === 0) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={18} /> Volver
        </button>
        <div className={styles.emptyState}>
          <Dumbbell size={48} />
          <h3>Sin ejercicios para ejecutar</h3>
          <p>Agrega ejercicios a esta rutina primero</p>
          <Button variant="primary" onClick={onBack}>
            Volver a la rutina
          </Button>
        </div>
      </div>
    )
  }

  if (completed) {
    return (
      <div className={styles.container}>
        <div className={styles.completedScreen}>
          <div className={styles.trophyWrap}>
            <div className={styles.trophyCircle}>
              <Trophy size={48} />
            </div>
          </div>
          <h2 className={styles.completedTitle}>¡Rutina Completada!</h2>
          <p className={styles.completedSubtitle}>
            Has completado la rutina "{rutina.nombre}"
          </p>
          <div className={styles.completedStats}>
            <div className={styles.completedStat}>
              <span className={styles.completedStatValue}>{formatTime(timerSeconds)}</span>
              <span className={styles.completedStatLabel}>Tiempo total</span>
            </div>
            <div className={styles.completedStat}>
              <span className={styles.completedStatValue}>{exercises.length}</span>
              <span className={styles.completedStatLabel}>Ejercicios</span>
            </div>
            <div className={styles.completedStat}>
              <span className={styles.completedStatValue}>{totalSetsDone}</span>
              <span className={styles.completedStatLabel}>Series totales</span>
            </div>
          </div>
          <div className={styles.completedActions}>
            <Button variant="secondary" icon={<RotateCcw size={16} />} onClick={() => {
              setCompleted(false)
              setCurrentIdx(0)
              setTimerSeconds(0)
              setTotalSetsDone(0)
              fetchRoutine()
            }}>
              Repetir
            </Button>
            <Button variant="primary" icon={<Check size={16} />} onClick={onFinish}>
              Finalizar
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.topBar}>
        <button className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={18} /> Salir
        </button>
        <div className={styles.timerWrap}>
          <button className={styles.timerBtn} onClick={toggleTimer}>
            {timerRunning ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <span className={styles.timerText}>{formatTime(timerSeconds)}</span>
        </div>
        <Button
          variant="primary"
          size="sm"
          icon={<Check size={14} />}
          onClick={handleFinish}
        >
          Finalizar
        </Button>
      </div>

      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{
            width: `${progress}%`,
            background:
              MUSCLE_COLORS[rutina.grupoMuscular] || "#6366F1",
          }}
        />
      </div>
      <div className={styles.progressInfo}>
        <span>
          {totalSetsDone} / {totalSetsTotal} series
        </span>
        <span>{Math.round(progress)}% completado</span>
      </div>

      <div className={styles.exerciseNav}>
        {exercises.map((ex, idx) => (
          <button
            key={ex.ejercicio.rut_eje_id}
            className={`${styles.navDot} ${
              idx === currentIdx ? styles.navDotActive : ""
            } ${ex.completado ? styles.navDotDone : ""}`}
            onClick={() => setCurrentIdx(idx)}
            style={{
              background:
                idx === currentIdx
                  ? MUSCLE_COLORS[rutina.grupoMuscular] || "#6366F1"
                  : ex.completado
                  ? "#22C55E"
                  : undefined,
            }}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      <Card padding="lg" className={styles.exercisePanel}>
        <div className={styles.exerciseTitleRow}>
          <div>
            <h2 className={styles.exerciseTitle}>
              {currentExercise.ejercicio.ejercicio?.nombre || `Ejercicio ${currentIdx + 1}`}
            </h2>
            <div className={styles.exerciseMeta}>
              <span
                className={styles.muscleTag}
                style={{
                  background:
                    (MUSCLE_COLORS[rutina.grupoMuscular] || "#6366F1") +
                    "18",
                  color: MUSCLE_COLORS[rutina.grupoMuscular] || "#6366F1",
                }}
              >
                {MUSCLE_LABELS[rutina.grupoMuscular] || rutina.grupoMuscular}
              </span>
              <span className={styles.metaText}>
                Descanso: {currentExercise.ejercicio.rut_eje_descanso_seg}s
              </span>
            </div>
          </div>
        </div>

        <div className={styles.setsTable}>
          <div className={styles.setsHeader}>
            <span className={styles.setHeaderCol}>Serie</span>
            <span className={styles.setHeaderCol}>Reps</span>
            <span className={styles.setHeaderCol}>Peso</span>
            <span className={styles.setHeaderCol}>Estado</span>
            <span className={styles.setHeaderCol}>Acción</span>
          </div>
          {currentExercise.sets.map((set, setIdx) => (
            <div
              key={setIdx}
              className={`${styles.setRow} ${set.completado ? styles.setRowDone : ""}`}
            >
              <span className={styles.setCol}>
                <span className={styles.setNumber}>{setIdx + 1}</span>
              </span>
              <span className={styles.setCol}>
                <input
                  type="number"
                  className={styles.setInput}
                  value={set.repeticiones}
                  onChange={(e) =>
                    updateSetReps(setIdx, parseInt(e.target.value) || 0)
                  }
                  disabled={set.completado}
                  min={0}
                />
              </span>
              <span className={styles.setCol}>
                <div className={styles.weightInput}>
                  <input
                    type="number"
                    className={styles.setInput}
                    value={set.peso ?? ""}
                    onChange={(e) =>
                      updateSetPeso(
                        setIdx,
                        e.target.value ? parseFloat(e.target.value) : null
                      )
                    }
                    disabled={set.completado}
                    placeholder="—"
                    min={0}
                    step={0.5}
                  />
                  <span className={styles.weightUnit}>kg</span>
                </div>
              </span>
              <span className={styles.setCol}>
                {set.completado ? (
                  <Badge variant="success" size="sm" dot>
                    Hecho
                  </Badge>
                ) : (
                  <Badge variant="neutral" size="sm">Pendiente</Badge>
                )}
              </span>
              <span className={styles.setCol}>
                {!set.completado && (
                  <button
                    className={styles.completeSetBtn}
                    onClick={() => completeSet(setIdx)}
                    style={{
                      background:
                        MUSCLE_COLORS[rutina.grupoMuscular] || "#6366F1",
                    }}
                  >
                    <Check size={14} />
                  </button>
                )}
              </span>
            </div>
          ))}
        </div>

        {currentExercise.ejercicio.rut_eje_observacion && (
          <div className={styles.exerciseNote}>
            <Flame size={14} />
            <span>{currentExercise.ejercicio.rut_eje_observacion}</span>
          </div>
        )}
      </Card>

      <div className={styles.bottomActions}>
        <Button
          variant="ghost"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx(currentIdx - 1)}
        >
          ← Anterior
        </Button>
        {currentIdx < exercises.length - 1 ? (
          <Button
            variant="primary"
            icon={<SkipForward size={16} />}
            onClick={skipExercise}
          >
            Siguiente
          </Button>
        ) : (
          <Button
            variant="primary"
            icon={<Check size={16} />}
            onClick={handleFinish}
          >
            Completar Rutina
          </Button>
        )}
      </div>
    </div>
  )
}
