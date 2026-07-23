import { useState, useEffect, useCallback } from "react"
import {
  ArrowLeft,
  Search,
  Dumbbell,
  Filter,
  X,
  Grid3X3,
  List,
  Target,
  Clock,
} from "lucide-react"
import Button from "../../ui/Button"
import Badge from "../../ui/Badge"
import SearchBar from "../../ui/SearchBar"
import Select from "../../ui/Select"
import EmptyState from "../../ui/EmptyState"
import { useTopBar } from "../../../contexts/TopBarContext"
import { entrenamientoService } from "../../../services/entrenamientoService"
import type {
  Ejercicio,
  EjercicioGrupoMuscular,
  EjercicioTipo,
} from "../../../types/training"
import styles from "./ExerciseCatalogPage.module.css"

interface ExerciseCatalogPageProps {
  onBack: () => void
}

const MUSCLE_COLORS: Record<string, string> = {
  PECHO: "#EF4444",
  ESPALDA: "#3B82F6",
  PIERNAS: "#22C55E",
  HOMBROS: "#F59E0B",
  BRAZOS: "#8B5CF6",
  ABDOMEN: "#EC4899",
  GLUTEOS: "#14B8A6",
  FULL_BODY: "#6366F1",
  CARDIO: "#F97316",
}

const MUSCLE_LABELS: Record<string, string> = {
  PECHO: "Pecho",
  ESPALDA: "Espalda",
  PIERNAS: "Piernas",
  HOMBROS: "Hombros",
  BRAZOS: "Brazos",
  ABDOMEN: "Abdomen",
  GLUTEOS: "Glúteos",
  FULL_BODY: "Full Body",
  CARDIO: "Cardio",
}

const TIPO_LABELS: Record<string, string> = {
  MAQUINA: "Máquina",
  PESO_LIBRE: "Peso Libre",
  CARDIO: "Cardio",
}

const TIPO_COLORS: Record<string, string> = {
  MAQUINA: "#3B82F6",
  PESO_LIBRE: "#8B5CF6",
  CARDIO: "#EF4444",
}

export default function ExerciseCatalogPage({ onBack }: ExerciseCatalogPageProps) {
  const { setTitle } = useTopBar()
  const [exercises, setExercises] = useState<Ejercicio[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filterMuscle, setFilterMuscle] = useState("")
  const [filterTipo, setFilterTipo] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedExercise, setSelectedExercise] = useState<Ejercicio | null>(null)

  useEffect(() => {
    setTitle("Catálogo de Ejercicios", "Explora y busca ejercicios por grupo muscular y tipo")
  }, [setTitle])

  const fetchExercises = useCallback(async () => {
    try {
      setLoading(true)
      const data = await entrenamientoService.getEjercicios({
        grupo_muscular: filterMuscle || undefined,
        tipo: filterTipo || undefined,
        buscar: search || undefined,
      })
      setExercises(data)
    } catch (err) {
      console.error("Error loading exercises:", err)
      setExercises([])
    } finally {
      setLoading(false)
    }
  }, [filterMuscle, filterTipo, search])

  useEffect(() => {
    fetchExercises()
  }, [fetchExercises])

  const hasFilters = search || filterMuscle || filterTipo

  const clearFilters = () => {
    setSearch("")
    setFilterMuscle("")
    setFilterTipo("")
  }

  const groupedByMuscle = exercises.reduce((acc, ej) => {
    const key = ej.grupoMuscular
    if (!acc[key]) acc[key] = []
    acc[key].push(ej)
    return acc
  }, {} as Record<string, Ejercicio[]>)

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={18} /> Volver
        </button>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <div className={styles.searchWrap}>
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Buscar ejercicio..."
            />
          </div>
          <button
            className={`${styles.filterBtn} ${showFilters ? styles.filterBtnActive : ""}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={16} />
            Filtros
            {hasFilters && <span className={styles.filterDot} />}
          </button>
        </div>
        <div className={styles.toolbarRight}>
          <div className={styles.viewToggle}>
            <button
              className={`${styles.viewBtn} ${viewMode === "grid" ? styles.viewBtnActive : ""}`}
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 size={16} />
            </button>
            <button
              className={`${styles.viewBtn} ${viewMode === "list" ? styles.viewBtnActive : ""}`}
              onClick={() => setViewMode("list")}
            >
              <List size={16} />
            </button>
          </div>
          <span className={styles.count}>
            {exercises.length} ejercicio{exercises.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {showFilters && (
        <div className={styles.filtersPanel}>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Grupo muscular</label>
            <div className={styles.filterChips}>
              <button
                className={`${styles.chip} ${!filterMuscle ? styles.chipActive : ""}`}
                onClick={() => setFilterMuscle("")}
              >
                Todos
              </button>
              {Object.entries(MUSCLE_LABELS).map(([k, v]) => (
                <button
                  key={k}
                  className={`${styles.chip} ${filterMuscle === k ? styles.chipActive : ""}`}
                  onClick={() => setFilterMuscle(k)}
                >
                  <span
                    className={styles.chipDot}
                    style={{ background: MUSCLE_COLORS[k] }}
                  />
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Tipo</label>
            <div className={styles.filterChips}>
              <button
                className={`${styles.chip} ${!filterTipo ? styles.chipActive : ""}`}
                onClick={() => setFilterTipo("")}
              >
                Todos
              </button>
              {Object.entries(TIPO_LABELS).map(([k, v]) => (
                <button
                  key={k}
                  className={`${styles.chip} ${filterTipo === k ? styles.chipActive : ""}`}
                  onClick={() => setFilterTipo(k)}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
          {hasFilters && (
            <button className={styles.clearFilters} onClick={clearFilters}>
              <X size={14} /> Limpiar
            </button>
          )}
        </div>
      )}

      {loading ? (
        <div className={styles.loadingGrid}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className={styles.skeletonCard}>
              <div className={styles.skeletonLine} style={{ width: "60%", height: 16 }} />
              <div className={styles.skeletonLine} style={{ width: "40%", height: 12 }} />
            </div>
          ))}
        </div>
      ) : exercises.length === 0 ? (
        <div className={styles.emptyWrap}>
          <EmptyState
            icon={<Dumbbell size={48} />}
            title={hasFilters ? "No se encontraron ejercicios" : "Sin ejercicios"}
            description={
              hasFilters
                ? "Ajusta los filtros para ver más resultados"
                : "El catálogo de ejercicios está vacío"
            }
            actionLabel={hasFilters ? "Limpiar filtros" : undefined}
            onAction={hasFilters ? clearFilters : undefined}
          />
        </div>
      ) : viewMode === "grid" ? (
        <div className={styles.muscleGroups}>
          {Object.entries(groupedByMuscle).map(([muscle, ejercicios]) => (
            <div key={muscle} className={styles.muscleSection}>
              <div className={styles.muscleHeader}>
                <span
                  className={styles.muscleDot}
                  style={{ background: MUSCLE_COLORS[muscle] }}
                />
                <h3 className={styles.muscleTitle}>
                  {MUSCLE_LABELS[muscle] || muscle}
                </h3>
                <span className={styles.muscleCount}>{ejercicios.length}</span>
              </div>
              <div className={styles.exerciseGrid}>
                {ejercicios.map((ej) => (
                  <button
                    key={ej.id}
                    className={styles.exerciseCard}
                    onClick={() =>
                      setSelectedExercise(
                        selectedExercise?.id === ej.id ? null : ej
                      )
                    }
                  >
                    <div className={styles.exerciseCardTop}>
                      <div
                        className={styles.exerciseTypeBadge}
                        style={{
                          background: (TIPO_COLORS[ej.tipo] || "#6366F1") + "18",
                          color: TIPO_COLORS[ej.tipo] || "#6366F1",
                        }}
                      >
                        {TIPO_LABELS[ej.tipo] || ej.tipo}
                      </div>
                      {ej.equipo && (
                        <span className={styles.exerciseEquip}>{ej.equipo}</span>
                      )}
                    </div>
                    <h4 className={styles.exerciseName}>{ej.nombre}</h4>
                    {ej.descripcion && (
                      <p className={styles.exerciseDesc}>{ej.descripcion}</p>
                    )}
                    <div
                      className={styles.exerciseFooter}
                      style={{
                        borderColor:
                          MUSCLE_COLORS[muscle] || "#6366F1",
                      }}
                    >
                      <span className={styles.exerciseMuscleLabel}>
                        {MUSCLE_LABELS[muscle] || muscle}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.exerciseTable}>
          <div className={styles.tableHeader}>
            <span className={styles.colNombre}>Nombre</span>
            <span className={styles.colGrupo}>Grupo muscular</span>
            <span className={styles.colTipo}>Tipo</span>
            <span className={styles.colEquipo}>Equipo</span>
            <span className={styles.colDesc}>Descripción</span>
          </div>
          {exercises.map((ej) => (
            <div
              key={ej.id}
              className={styles.tableRow}
              onClick={() => setSelectedExercise(ej)}
            >
              <span className={styles.colNombre}>{ej.nombre}</span>
              <span className={styles.colGrupo}>
                <span
                  className={styles.tableDot}
                  style={{ background: MUSCLE_COLORS[ej.grupoMuscular] }}
                />
                {MUSCLE_LABELS[ej.grupoMuscular] || ej.grupoMuscular}
              </span>
              <span className={styles.colTipo}>
                <Badge variant="neutral" size="sm">
                  {TIPO_LABELS[ej.tipo] || ej.tipo}
                </Badge>
              </span>
              <span className={styles.colEquipo}>{ej.equipo || "—"}</span>
              <span className={styles.colDesc}>{ej.descripcion || "—"}</span>
            </div>
          ))}
        </div>
      )}

      {selectedExercise && (
        <div className={styles.detailPanel}>
          <div className={styles.detailHeader}>
            <h3 className={styles.detailTitle}>{selectedExercise.nombre}</h3>
            <button
              className={styles.detailClose}
              onClick={() => setSelectedExercise(null)}
            >
              <X size={18} />
            </button>
          </div>
          <div className={styles.detailContent}>
            <div className={styles.detailRow}>
              <Target size={16} />
              <span>
                {MUSCLE_LABELS[selectedExercise.grupoMuscular] ||
                  selectedExercise.grupoMuscular}
              </span>
            </div>
            <div className={styles.detailRow}>
              <Dumbbell size={16} />
              <span>{TIPO_LABELS[selectedExercise.tipo] || selectedExercise.tipo}</span>
            </div>
            {selectedExercise.equipo && (
              <div className={styles.detailRow}>
                <Clock size={16} />
                <span>Equipo: {selectedExercise.equipo}</span>
              </div>
            )}
            {selectedExercise.descripcion && (
              <p className={styles.detailDesc}>{selectedExercise.descripcion}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
