import { useState, useEffect, useCallback } from "react"
import {
  Plus,
  Dumbbell,
  BarChart3,
  Calendar,
  TrendingUp,
  Search,
  Filter,
  LayoutGrid,
  List,
  MoreVertical,
  Eye,
  Copy,
  Trash2,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Loader2,
  Save,
  Check,
  SearchCode,
} from "lucide-react"
import Button from "../../ui/Button"
import Badge from "../../ui/Badge"
import SearchBar from "../../ui/SearchBar"
import EmptyState from "../../ui/EmptyState"
import Card from "../../ui/Card"
import Modal from "../../ui/Modal"
import { useTopBar } from "../../../contexts/TopBarContext"
import { useAuth } from "../../../contexts/AuthContext"
import { entrenamientoService } from "../../../services/entrenamientoService"
import { iaService } from "../../../services/iaService"
import type { AIPlanEntrenamientoSemanal } from "../../../services/iaService"
import type {
  PlanEntrenamiento,
  PlanEstado,
  PlanNivel,
  DashboardStats,
} from "../../../types/training"
import { PLAN_ESTADO_LABELS } from "../../../types/training"
import styles from "./PlanDashboardPage.module.css"

interface PlanDashboardPageProps {
  onSelectPlan: (id: number) => void
  onCreatePlan: () => void
  onViewExercises: () => void
  existingAIPlans: AIPlanEntrenamientoSemanal[]
  loadingExistingAI: boolean
  onSearchAIPlans: () => void
  searchingAI: boolean
  aiSearchResults: AIPlanEntrenamientoSemanal[]
  showSearchResults: boolean
  onCloseSearchResults: () => void
}

const ESTADO_COLORS: Record<PlanEstado, "success" | "warning" | "error" | "info" | "neutral"> = {
  ACTIVO: "success",
  PENDIENTE: "info",
  PENDIENTE_APROBACION: "warning",
  FINALIZADO: "neutral",
  SUSPENDIDO: "warning",
}

const NIVEL_COLORS: Record<PlanNivel, string> = {
  PRINCIPIANTE: "#22C55E",
  INTERMEDIO: "#F59E0B",
  AVANZADO: "#EF4444",
}

export default function PlanDashboardPage({
  onSelectPlan,
  onCreatePlan,
  onViewExercises,
  existingAIPlans,
  loadingExistingAI,
  onSearchAIPlans,
  searchingAI,
  aiSearchResults,
  showSearchResults,
  onCloseSearchResults,
}: PlanDashboardPageProps) {
  const { setTitle } = useTopBar()
  const { user } = useAuth()
  const [plans, setPlans] = useState<PlanEntrenamiento[]>([])
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filterEstado, setFilterEstado] = useState<string>("")
  const [filterNivel, setFilterNivel] = useState<string>("")
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [openMenuId, setOpenMenuId] = useState<number | null>(null)
  const [page, setPage] = useState(1)
  const perPage = 9

  const [showAIPlanModal, setShowAIPlanModal] = useState(false)
  const [aiPlan, setAiPlan] = useState<AIPlanEntrenamientoSemanal | null>(null)
  const [loadingAI, setLoadingAI] = useState(false)
  const [errorAI, setErrorAI] = useState<string | null>(null)
  const [savingAIPlan, setSavingAIPlan] = useState(false)
  const [aiPlanSaved, setAiPlanSaved] = useState(false)
  const [selectedSearchPlanIndex, setSelectedSearchPlanIndex] = useState(0)

  useEffect(() => {
    setTitle("Entrenamiento", "Gestiona los planes y rutinas de entrenamiento")
  }, [setTitle])

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const plansData = await entrenamientoService.getPlanes({
        estado: filterEstado || undefined,
        nivel: filterNivel || undefined,
        buscar: search || undefined,
      })
      setPlans(plansData)

      try {
        const statsData = await entrenamientoService.getDashboardStats()
        setStats(statsData)
      } catch {
        setStats(null)
      }
    } catch (err) {
      console.error("Error loading dashboard:", err)
      setPlans([])
    } finally {
      setLoading(false)
    }
  }, [filterEstado, filterNivel, search])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    setPage(1)
  }, [search, filterEstado, filterNivel])

  const filteredPlans = plans.filter((p) => {
    if (!search) return true
    const q = search.toLowerCase()
    return (
      p.plaObjetivo?.toLowerCase().includes(q) ||
      p.plaObservaciones?.toLowerCase().includes(q) ||
      p.profesionalNombre?.toLowerCase().includes(q)
    )
  })

  const totalPages = Math.ceil(filteredPlans.length / perPage)
  const paginatedPlans = filteredPlans.slice(
    (page - 1) * perPage,
    page * perPage
  )

  const clearFilters = () => {
    setSearch("")
    setFilterEstado("")
    setFilterNivel("")
  }

  const hasFilters = search || filterEstado || filterNivel

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar este plan de entrenamiento?")) return
    try {
      await entrenamientoService.deletePlan(id)
      setPlans((prev) => prev.filter((p) => p.id !== id))
      setOpenMenuId(null)
    } catch (err) {
      console.error("Error deleting plan:", err)
    }
  }

  const handleDuplicate = async (id: number) => {
    try {
      const newPlan = await entrenamientoService.duplicatePlan(id)
      setPlans((prev) => [newPlan, ...prev])
      setOpenMenuId(null)
    } catch (err) {
      console.error("Error duplicating plan:", err)
    }
  }

  const handleAIPlan = useCallback(async () => {
    if (!user) return
    setShowAIPlanModal(true)
    setLoadingAI(true)
    setErrorAI(null)
    setAiPlan(null)
    setAiPlanSaved(false)
    try {
      const plan = await iaService.getPlanEntrenamiento(user.id)
      setAiPlan(plan)
    } catch (err: any) {
      setErrorAI(err?.message || "Error al generar el plan con IA")
    } finally {
      setLoadingAI(false)
    }
  }, [user])

  const handleSaveAIPlan = useCallback(async () => {
    if (!aiPlan) return
    try {
      setSavingAIPlan(true)
      await entrenamientoService.saveIAPlan(aiPlan)
      setAiPlanSaved(true)
    } catch {
      setErrorAI("Error al guardar el plan")
    } finally {
      setSavingAIPlan(false)
    }
  }, [aiPlan])

  const handleViewExistingAIPlan = useCallback((planIndex: number = 0) => {
    if (!existingAIPlans.length) return
    const plan = existingAIPlans[planIndex]
    if (!plan) return
    setAiPlan(plan)
    setErrorAI(null)
    setAiPlanSaved(false)
    setShowAIPlanModal(true)
  }, [existingAIPlans])

  const handleViewSearchResult = useCallback((planIndex: number) => {
    if (!aiSearchResults.length) return
    const plan = aiSearchResults[planIndex]
    if (!plan) return
    setSelectedSearchPlanIndex(planIndex)
    setAiPlan(plan)
    setErrorAI(null)
    setAiPlanSaved(false)
    setShowAIPlanModal(true)
  }, [aiSearchResults])

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerActions}>
          <Button
            variant="secondary"
            icon={<Dumbbell size={16} />}
            onClick={onViewExercises}
          >
            Ejercicios
          </Button>
          <button
            className={styles.iaPlanBtn}
            onClick={handleAIPlan}
            disabled={loadingAI}
          >
            {loadingAI ? (
              <Loader2 size={16} className={styles.iaSpin} />
            ) : (
              <Sparkles size={16} />
            )}
            {loadingAI ? "Generando..." : "IA Plan de Ejercicio"}
          </button>
          <button
            className={styles.iaSearchBtn}
            onClick={onSearchAIPlans}
            disabled={searchingAI}
          >
            {searchingAI ? (
              <Loader2 size={16} className={styles.iaSpin} />
            ) : (
              <SearchCode size={16} />
            )}
            {searchingAI ? "Buscando..." : "Buscar Planes IA"}
          </button>
          <Button
            variant="primary"
            icon={<Plus size={16} />}
            onClick={onCreatePlan}
          >
            Nuevo Plan
          </Button>
        </div>
      </div>

      {!loadingExistingAI && existingAIPlans.length > 0 && (
        <div className={styles.existingAIPlanCard}>
          <div className={styles.existingAIPlanHeader}>
            <Sparkles size={20} className={styles.existingAIPlanIcon} />
            <div className={styles.existingAIPlanInfo}>
              <h3 className={styles.existingAIPlanTitle}>
                {existingAIPlans.length === 1
                  ? existingAIPlans[0].titulo
                  : `${existingAIPlans.length} planes de entrenamiento IA encontrados`}
              </h3>
              <p className={styles.existingAIPlanObjetivo}>
                {existingAIPlans.length === 1
                  ? existingAIPlans[0].objetivo
                  : "Haz clic en 'Ver plan' para revisarlos"}
              </p>
            </div>
          </div>
          {existingAIPlans.length === 1 && existingAIPlans[0].dias_entrenamiento && (
            <div className={styles.existingAIPlanMeta}>
              <span className={styles.existingAIPlanMetaItem}>
                <Calendar size={14} />
                {existingAIPlans[0].frecuencia}
              </span>
              <span className={styles.existingAIPlanMetaItem}>
                <Dumbbell size={14} />
                {Object.keys(existingAIPlans[0].dias_entrenamiento).length} días de entrenamiento
              </span>
            </div>
          )}
          <div className={styles.existingAIPlanActions}>
            {existingAIPlans.length > 1 && (
              <Button
                variant="ghost"
                icon={<Eye size={16} />}
                onClick={onSearchAIPlans}
              >
                Ver planes
              </Button>
            )}
            {existingAIPlans.length === 1 && (
              <Button
                variant="secondary"
                icon={<Eye size={16} />}
                onClick={onSearchAIPlans}
              >
                Ver plan
              </Button>
            )}
          </div>
        </div>
      )}

      {stats && (
        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: "#EF444418", color: "#EF4444" }}>
              <BarChart3 size={20} />
            </div>
            <div className={styles.statText}>
              <span className={styles.statValue}>{stats.totalPlanes}</span>
              <span className={styles.statLabel}>Total planes</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: "#22C55E18", color: "#22C55E" }}>
              <TrendingUp size={20} />
            </div>
            <div className={styles.statText}>
              <span className={styles.statValue}>{stats.planesActivos}</span>
              <span className={styles.statLabel}>Planes activos</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: "#3B82F618", color: "#3B82F6" }}>
              <Calendar size={20} />
            </div>
            <div className={styles.statText}>
              <span className={styles.statValue}>{stats.totalRutinas}</span>
              <span className={styles.statLabel}>Rutinas</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: "#8B5CF618", color: "#8B5CF6" }}>
              <Dumbbell size={20} />
            </div>
            <div className={styles.statText}>
              <span className={styles.statValue}>{stats.totalEjercicios}</span>
              <span className={styles.statLabel}>Ejercicios</span>
            </div>
          </div>
        </div>
      )}

      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <div className={styles.searchWrap}>
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Buscar planes..."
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
              aria-label="Vista cuadrícula"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              className={`${styles.viewBtn} ${viewMode === "list" ? styles.viewBtnActive : ""}`}
              onClick={() => setViewMode("list")}
              aria-label="Vista lista"
            >
              <List size={16} />
            </button>
          </div>
          <span className={styles.resultCount}>
            {filteredPlans.length} plan{filteredPlans.length !== 1 ? "es" : ""}
          </span>
        </div>
      </div>

      {showFilters && (
        <div className={styles.filtersPanel}>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Estado</label>
            <div className={styles.filterChips}>
              {(["", "ACTIVO", "PENDIENTE", "FINALIZADO", "SUSPENDIDO"] as const).map(
                (val) => (
                  <button
                    key={val}
                    className={`${styles.chip} ${filterEstado === val ? styles.chipActive : ""}`}
                    onClick={() => setFilterEstado(val)}
                  >
                    {val ? PLAN_ESTADO_LABELS[val] : "Todos"}
                  </button>
                )
              )}
            </div>
          </div>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Nivel</label>
            <div className={styles.filterChips}>
              {(["", "PRINCIPIANTE", "INTERMEDIO", "AVANZADO"] as const).map(
                (val) => (
                  <button
                    key={val}
                    className={`${styles.chip} ${filterNivel === val ? styles.chipActive : ""}`}
                    onClick={() => setFilterNivel(val)}
                  >
                    {val
                      ? val.charAt(0) + val.slice(1).toLowerCase()
                      : "Todos"}
                  </button>
                )
              )}
            </div>
          </div>
          {hasFilters && (
            <button className={styles.clearFilters} onClick={clearFilters}>
              <X size={14} />
              Limpiar filtros
            </button>
          )}
        </div>
      )}

      {loading ? (
        <div className={styles.loadingGrid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={styles.skeletonCard}>
              <div className={styles.skeletonLine} style={{ width: "60%", height: 18 }} />
              <div className={styles.skeletonLine} style={{ width: "40%", height: 14 }} />
              <div className={styles.skeletonLine} style={{ width: "80%", height: 14 }} />
            </div>
          ))}
        </div>
      ) : filteredPlans.length === 0 ? (
        <div className={styles.emptyWrapper}>
          <EmptyState
            icon={<Dumbbell size={48} />}
            title={hasFilters ? "No se encontraron planes" : "Sin planes de entrenamiento"}
            description={
              hasFilters
                ? "Prueba ajustando los filtros de búsqueda"
                : "Crea tu primer plan de entrenamiento para comenzar"
            }
            actionLabel={hasFilters ? "Limpiar filtros" : "Crear Plan"}
            onAction={hasFilters ? clearFilters : onCreatePlan}
          />
        </div>
      ) : viewMode === "grid" ? (
        <>
          <div className={styles.plansGrid}>
            {paginatedPlans.map((plan) => (
              <div
                key={plan.id}
                className={styles.planCard}
                onClick={() => onSelectPlan(plan.id)}
              >
                <div className={styles.planCardHeader}>
                  <div className={styles.planCardTitle}>
                    <span className={styles.planObjetivo}>
                      {plan.plaObjetivo}
                    </span>
                    <div className={styles.planMenuWrap}>
                      <button
                        className={styles.menuBtn}
                        onClick={(e) => {
                          e.stopPropagation()
                          setOpenMenuId(
                            openMenuId === plan.id ? null : plan.id
                          )
                        }}
                      >
                        <MoreVertical size={16} />
                      </button>
                      {openMenuId === plan.id && (
                        <div className={styles.dropdown}>
                          <button
                            className={styles.dropdownItem}
                            onClick={(e) => {
                              e.stopPropagation()
                              onSelectPlan(plan.id)
                              setOpenMenuId(null)
                            }}
                          >
                            <Eye size={14} /> Ver detalles
                          </button>
                          <button
                            className={styles.dropdownItem}
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDuplicate(plan.id)
                            }}
                          >
                            <Copy size={14} /> Duplicar
                          </button>
                          <button
                            className={`${styles.dropdownItem} ${styles.dropdownDanger}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDelete(plan.id)
                            }}
                          >
                            <Trash2 size={14} /> Eliminar
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={styles.planBadges}>
                    <Badge variant={ESTADO_COLORS[plan.plaEstado]} size="sm" dot>
                      {plan.plaEstado}
                    </Badge>
                    <Badge variant="neutral" size="sm">
                      {plan.plaNivel}
                    </Badge>
                  </div>
                </div>

                <div className={styles.planCardBody}>
                  <div className={styles.planMeta}>
                    <Calendar size={14} />
                    <span>
                      {plan.plaFechaInicio} — {plan.plaFechaFin}
                    </span>
                  </div>
                  <div className={styles.planMeta}>
                    <Dumbbell size={14} />
                    <span>
                      {plan.plaDuracion} {plan.plaUnidadDuracion === "SEMANA" ? "semanas" : "meses"}
                    </span>
                  </div>
                  {plan.profesionalNombre && (
                    <div className={styles.planMeta}>
                      <Sparkles size={14} />
                      <span>{plan.profesionalNombre}</span>
                    </div>
                  )}
                  {plan.plaObservaciones && (
                    <p className={styles.planObservaciones}>
                      {plan.plaObservaciones}
                    </p>
                  )}
                </div>

                <div className={styles.planCardFooter}>
                  <span className={styles.originTag}>
                    {plan.plaOrigen === "IA" ? "Generado por IA" : "Profesional"}
                  </span>
                  <span className={styles.viewDetail}>
                    Ver <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                className={styles.pageBtn}
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft size={16} />
              </button>
              <span className={styles.pageInfo}>
                {page} / {totalPages}
              </span>
              <button
                className={styles.pageBtn}
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className={styles.plansList}>
          <div className={styles.listHeader}>
            <span className={styles.listColObjetivo}>Objetivo</span>
            <span className={styles.listColNivel}>Nivel</span>
            <span className={styles.listColEstado}>Estado</span>
            <span className={styles.listColDuracion}>Duración</span>
            <span className={styles.listColFecha}>Fechas</span>
            <span className={styles.listColOrigen}>Origen</span>
            <span className={styles.listColAcciones}></span>
          </div>
          {paginatedPlans.map((plan) => (
            <div
              key={plan.id}
              className={styles.listRow}
              onClick={() => onSelectPlan(plan.id)}
            >
              <span className={styles.listColObjetivo}>
                <span className={styles.listObjetivo}>{plan.plaObjetivo}</span>
                {plan.profesionalNombre && (
                  <span className={styles.listProfName}>{plan.profesionalNombre}</span>
                )}
              </span>
              <span className={styles.listColNivel}>
                <Badge variant="neutral" size="sm">{plan.plaNivel}</Badge>
              </span>
              <span className={styles.listColEstado}>
                <Badge variant={ESTADO_COLORS[plan.plaEstado]} size="sm" dot>
                  {plan.plaEstado}
                </Badge>
              </span>
              <span className={styles.listColDuracion}>
                {plan.plaDuracion} {plan.plaUnidadDuracion === "SEMANA" ? "semanas" : "meses"}
              </span>
              <span className={styles.listColFecha}>
                {plan.plaFechaInicio} — {plan.plaFechaFin}
              </span>
              <span className={styles.listColOrigen}>
                <Badge
                  variant={plan.plaOrigen === "IA" ? "info" : "primary"}
                  size="sm"
                >
                  {plan.plaOrigen === "IA" ? "IA" : "Profesional"}
                </Badge>
              </span>
              <span className={styles.listColAcciones}>
                <button
                  className={styles.menuBtn}
                  onClick={(e) => {
                    e.stopPropagation()
                    setOpenMenuId(
                      openMenuId === plan.id ? null : plan.id
                    )
                  }}
                >
                  <MoreVertical size={16} />
                </button>
                {openMenuId === plan.id && (
                  <div className={styles.dropdown}>
                    <button
                      className={styles.dropdownItem}
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelectPlan(plan.id)
                        setOpenMenuId(null)
                      }}
                    >
                      <Eye size={14} /> Ver
                    </button>
                    <button
                      className={styles.dropdownItem}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDuplicate(plan.id)
                      }}
                    >
                      <Copy size={14} /> Duplicar
                    </button>
                    <button
                      className={`${styles.dropdownItem} ${styles.dropdownDanger}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(plan.id)
                      }}
                    >
                      <Trash2 size={14} /> Eliminar
                    </button>
                  </div>
                )}
              </span>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={showAIPlanModal}
        onClose={() => { setShowAIPlanModal(false); setAiPlan(null); setErrorAI(null); setAiPlanSaved(false) }}
        title="Plan de Entrenamiento IA"
        size="lg"
        footer={
          aiPlan && !loadingAI && !errorAI && (
            <div className={styles.aiPlanFooter}>
              <Button variant="ghost" onClick={() => { setShowAIPlanModal(false); setAiPlan(null); setErrorAI(null); setAiPlanSaved(false) }}>
                Cerrar
              </Button>
              <Button
                variant="primary"
                icon={aiPlanSaved ? <Check size={16} /> : <Save size={16} />}
                loading={savingAIPlan}
                disabled={aiPlanSaved}
                onClick={handleSaveAIPlan}
              >
                {aiPlanSaved ? "Plan Guardado" : "Guardar Plan"}
              </Button>
            </div>
          )
        }
      >
        {loadingAI && (
          <div className={styles.aiPlanLoading}>
            <Loader2 size={32} className={styles.iaSpin} />
            <p>Generando tu plan de entrenamiento con IA...</p>
          </div>
        )}

        {errorAI && !loadingAI && (
          <div className={styles.aiPlanError}>
            <p>{errorAI}</p>
          </div>
        )}

        {aiPlan && !loadingAI && (
          <div className={styles.aiPlanContainer}>
            <div className={styles.aiPlanHeader}>
              <h3 className={styles.aiPlanTitle}>{aiPlan.titulo}</h3>
              <p className={styles.aiPlanObjetivo}>{aiPlan.objetivo}</p>
              <p className={styles.aiPlanFrecuencia}>{aiPlan.frecuencia}</p>
            </div>

            {aiPlan.estructura_sesion && aiPlan.estructura_sesion.length > 0 && (
              <div className={styles.aiPlanSection}>
                <h4 className={styles.aiPlanSectionTitle}>Estructura de la Sesión</h4>
                <ul className={styles.aiPlanLista}>
                  {aiPlan.estructura_sesion.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {aiPlan.dias_entrenamiento && Object.keys(aiPlan.dias_entrenamiento).length > 0 && (
              <div className={styles.aiPlanSection}>
                <h4 className={styles.aiPlanSectionTitle}>Plan Semanal</h4>
                <div className={styles.aiPlanDias}>
                  {Object.entries(aiPlan.dias_entrenamiento).map(([dia, data]) => (
                    <div key={dia} className={styles.aiPlanDia}>
                      <div className={styles.aiPlanDiaHeader}>
                        <span className={styles.aiPlanDiaNombre}>
                          {dia.charAt(0).toUpperCase() + dia.slice(1)}
                        </span>
                        <span className={styles.aiPlanDiaTipo}>{data.tipo}</span>
                      </div>
                      {data.ejercicios && data.ejercicios.length > 0 && (
                        <div className={styles.aiPlanEjercicios}>
                          {data.ejercicios.map((ej, i) => (
                            <div key={i} className={styles.aiPlanEjercicio}>
                              <span className={styles.aiPlanEjercicioNombre}>{ej}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {data.justificacion && (
                        <p className={styles.aiPlanJustificacion}>{data.justificacion}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {aiPlan.notas_generales && (
              <div className={styles.aiPlanSection}>
                <h4 className={styles.aiPlanSectionTitle}>Notas Generales</h4>
                <p className={styles.aiPlanNotas}>{aiPlan.notas_generales}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        isOpen={showSearchResults}
        onClose={onCloseSearchResults}
        title="Planes de Entrenamiento IA - Búsqueda"
        size="lg"
        footer={
          <div className={styles.aiSearchFooter}>
            <Button variant="ghost" onClick={onCloseSearchResults}>
              Cerrar
            </Button>
          </div>
        }
      >
        {searchingAI && (
          <div className={styles.aiPlanLoading}>
            <Loader2 size={32} className={styles.iaSpin} />
            <p>Buscando planes de entrenamiento IA...</p>
          </div>
        )}

        {!searchingAI && aiSearchResults.length === 0 && (
          <div className={styles.aiSearchEmpty}>
            <SearchCode size={48} className={styles.aiSearchEmptyIcon} />
            <h3>No se encontraron planes</h3>
            <p>No hay planes de entrenamiento generados por IA para tu perfil. Intenta generar uno nuevo con "IA Plan de Ejercicio".</p>
          </div>
        )}

        {!searchingAI && aiSearchResults.length > 0 && (
          <div className={styles.aiSearchContainer}>
            <div className={styles.aiSearchTabs}>
              {aiSearchResults.map((plan, index) => (
                <button
                  key={index}
                  className={`${styles.aiSearchTab} ${selectedSearchPlanIndex === index ? styles.aiSearchTabActive : ""}`}
                  onClick={() => setSelectedSearchPlanIndex(index)}
                >
                  <Sparkles size={14} />
                  Plan {index + 1}
                </button>
              ))}
            </div>

            {aiSearchResults[selectedSearchPlanIndex] && (
              <div className={styles.aiSearchPlanContent}>
                <div className={styles.aiSearchPlanHeader}>
                  <div className={styles.aiSearchPlanInfo}>
                    <h3 className={styles.aiSearchPlanTitle}>
                      {aiSearchResults[selectedSearchPlanIndex].titulo}
                    </h3>
                    <p className={styles.aiSearchPlanObjetivo}>
                      {aiSearchResults[selectedSearchPlanIndex].objetivo}
                    </p>
                    <div className={styles.aiSearchPlanMeta}>
                      <span className={styles.aiSearchPlanMetaItem}>
                        <Calendar size={14} />
                        {aiSearchResults[selectedSearchPlanIndex].frecuencia}
                      </span>
                      {aiSearchResults[selectedSearchPlanIndex].dias_entrenamiento && (
                        <span className={styles.aiSearchPlanMetaItem}>
                          <Dumbbell size={14} />
                          {Object.keys(aiSearchResults[selectedSearchPlanIndex].dias_entrenamiento).length} días de entrenamiento
                        </span>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="primary"
                    icon={<Eye size={16} />}
                    onClick={() => handleViewSearchResult(selectedSearchPlanIndex)}
                  >
                    Ver detalle
                  </Button>
                </div>

                {aiSearchResults[selectedSearchPlanIndex].estructura_sesion && aiSearchResults[selectedSearchPlanIndex].estructura_sesion.length > 0 && (
                  <div className={styles.aiSearchPlanSection}>
                    <h4 className={styles.aiSearchPlanSectionTitle}>Estructura de la Sesión</h4>
                    <ul className={styles.aiSearchPlanLista}>
                      {aiSearchResults[selectedSearchPlanIndex].estructura_sesion.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {aiSearchResults[selectedSearchPlanIndex].dias_entrenamiento && Object.keys(aiSearchResults[selectedSearchPlanIndex].dias_entrenamiento).length > 0 && (
                  <div className={styles.aiSearchPlanSection}>
                    <h4 className={styles.aiSearchPlanSectionTitle}>Vista Previa del Plan Semanal</h4>
                    <div className={styles.aiSearchPlanDias}>
                      {Object.entries(aiSearchResults[selectedSearchPlanIndex].dias_entrenamiento).map(([dia, data]) => (
                        <div key={dia} className={styles.aiSearchPlanDia}>
                          <div className={styles.aiSearchPlanDiaHeader}>
                            <span className={styles.aiSearchPlanDiaNombre}>
                              {dia.charAt(0).toUpperCase() + dia.slice(1)}
                            </span>
                            <span className={styles.aiSearchPlanDiaTipo}>{data.tipo}</span>
                          </div>
                          {data.ejercicios && data.ejercicios.length > 0 && (
                            <div className={styles.aiSearchPlanEjercicios}>
                              {data.ejercicios.map((ej, i) => (
                                <div key={i} className={styles.aiSearchPlanEjercicio}>
                                  <span className={styles.aiSearchPlanEjercicioNombre}>{ej}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {aiSearchResults[selectedSearchPlanIndex].notas_generales && (
                  <div className={styles.aiSearchPlanSection}>
                    <h4 className={styles.aiSearchPlanSectionTitle}>Notas Generales</h4>
                    <p className={styles.aiSearchPlanNotas}>
                      {aiSearchResults[selectedSearchPlanIndex].notas_generales}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
