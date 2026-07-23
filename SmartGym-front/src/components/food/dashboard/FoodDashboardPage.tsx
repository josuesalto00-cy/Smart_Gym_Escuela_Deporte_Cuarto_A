import { useState, useEffect } from "react"
import {
  SearchCode,
  Sparkles,
  Loader2,
  Apple,
  Coffee,
  UtensilsCrossed,
  CakeSlice,
  Moon,
  Droplets,
  ClipboardList,
  StickyNote,
  X,
  Eye,
  Calendar,
  Target,
  Leaf,
} from "lucide-react"
import Modal from "../../ui/Modal"
import { useTopBar } from "../../../contexts/TopBarContext"
import type { AIPlanAlimentacion } from "../../../services/iaService"
import type { PlanAlimentacion } from "../../../features/alimentacion/alimentacion.types"
import styles from "./FoodDashboardPage.module.css"

interface FoodDashboardPageProps {
  existingAIPlans: AIPlanAlimentacion[]
  aiSearchResults: AIPlanAlimentacion[]
  searchingAI: boolean
  showSearchResults: boolean
  onSearchAIPlans: () => void
  onCloseSearchResults: () => void
  userName: string
  nutricionPlanes: PlanAlimentacion[]
  loadingPlanes: boolean
}

const MEAL_ICONS: Record<string, typeof Apple> = {
  desayuno: Coffee,
  media_manana: Apple,
  almuerzo: UtensilsCrossed,
  merienda: CakeSlice,
  cena: Moon,
}

const MEAL_LABELS: Record<string, string> = {
  desayuno: "Desayuno",
  media_manana: "Media Ma\u00F1ana",
  almuerzo: "Almuerzo",
  merienda: "Merienda",
  cena: "Cena",
}

const ORIGEN_LABELS: Record<string, string> = {
  profesional: "Profesional",
  ia: "Inteligencia Artificial",
  mixto: "Mixto",
}

const ESTADO_LABELS: Record<string, string> = {
  activo: "Activo",
  finalizado: "Finalizado",
  suspendido: "Suspendido",
}

const ESTADO_COLORS: Record<string, string> = {
  activo: "#22C55E",
  finalizado: "#6B7280",
  suspendido: "#EF4444",
}

export default function FoodDashboardPage({
  existingAIPlans,
  aiSearchResults,
  searchingAI,
  showSearchResults,
  onSearchAIPlans,
  onCloseSearchResults,
  userName,
  nutricionPlanes,
  loadingPlanes,
}: FoodDashboardPageProps) {
  const { setTitle } = useTopBar()
  const [selectedTab, setSelectedTab] = useState(0)
  const [detailPlan, setDetailPlan] = useState<AIPlanAlimentacion | null>(null)

  useEffect(() => {
    setTitle("Alimentaci\u00F3n", "Gestiona tu plan nutricional")
  }, [setTitle])

  useEffect(() => {
    if (showSearchResults) setSelectedTab(0)
  }, [showSearchResults, aiSearchResults.length])

  const plans = showSearchResults ? aiSearchResults : existingAIPlans
  const activePlan = plans[selectedTab] ?? null

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.headerTitle}>
            <Apple size={24} />
            Alimentaci\u00F3n
          </h1>
          <p className={styles.headerSubtitle}>
            {userName ? `Hola ${userName}, este es tu plan nutricional` : "Tu plan nutricional"}
          </p>
        </div>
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
      </div>

      {existingAIPlans.length > 0 && !showSearchResults && (
        <div className={styles.existingCard}>
          <div className={styles.existingCardHeader}>
            <Sparkles size={18} />
            <span>Planes nutricionales IA disponibles</span>
          </div>
          <p className={styles.existingCardCount}>
            Se encontraron {existingAIPlans.length} plan{existingAIPlans.length !== 1 ? "es" : ""} nutricional{existingAIPlans.length !== 1 ? "es" : ""}
          </p>
          <button className={styles.existingCardBtn} onClick={onSearchAIPlans} disabled={searchingAI}>
            {searchingAI ? "Cargando..." : "Ver planes"}
          </button>
        </div>
      )}

      {existingAIPlans.length === 0 && !searchingAI && !showSearchResults && (
        <div className={styles.emptyState}>
          <Sparkles size={48} />
          <h3>Sin planes nutricionales IA</h3>
          <p>No se encontraron planes nutricionales generados por IA para tu perfil.</p>
          <p>Haz clic en "Buscar Planes IA" para consultar al microservicio.</p>
        </div>
      )}

      {loadingPlanes && (
        <div className={styles.loadingState}>
          <Loader2 size={40} className={styles.iaSpin} />
          <p>Cargando planes de nutrici\u00F3n...</p>
        </div>
      )}

      {!loadingPlanes && nutricionPlanes.length > 0 && (
        <div className={styles.nutricionSection}>
          <div className={styles.nutricionHeader}>
            <Leaf size={18} />
            <span>Planes de Nutrici\u00F3n Asignados</span>
            <span className={styles.nutricionCount}>{nutricionPlanes.length}</span>
          </div>
          <div className={styles.nutricionGrid}>
            {nutricionPlanes.map((plan) => (
              <div key={plan.pla_id} className={styles.nutricionCard}>
                <div className={styles.nutricionCardHeader}>
                  <Target size={16} />
                  <span className={styles.nutricionCardTitle}>{plan.pla_objetivo || "Sin objetivo"}</span>
                </div>
                <div className={styles.nutricionCardMeta}>
                  <span className={styles.nutricionBadge} style={{ background: ESTADO_COLORS[plan.pla_estado] ?? "#6B7280" }}>
                    {ESTADO_LABELS[plan.pla_estado] ?? plan.pla_estado}
                  </span>
                  <span className={styles.nutricionOrigen}>{ORIGEN_LABELS[plan.pla_origen] ?? plan.pla_origen}</span>
                </div>
                <div className={styles.nutricionCardDates}>
                  <div className={styles.nutricionDateItem}>
                    <Calendar size={14} />
                    <span>Inicio: {plan.pla_fecha_inicio || "-"}</span>
                  </div>
                  <div className={styles.nutricionDateItem}>
                    <Calendar size={14} />
                    <span>Fin: {plan.pla_fecha_fin || "-"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {searchingAI && !showSearchResults && (
        <div className={styles.loadingState}>
          <Loader2 size={40} className={styles.iaSpin} />
          <p>Consultando microservicio de IA...</p>
        </div>
      )}

      <Modal
        isOpen={showSearchResults && !detailPlan}
        onClose={onCloseSearchResults}
        title="Planes Nutricionales IA"
        size="lg"
      >
        {plans.length === 0 ? (
          <div className={styles.emptyModal}>
            <Sparkles size={40} />
            <p>No se encontraron planes nutricionales IA para tu perfil.</p>
          </div>
        ) : (
          <>
            {plans.length > 1 && (
              <div className={styles.tabs}>
                {plans.map((plan, i) => (
                  <button
                    key={i}
                    className={`${styles.tab} ${i === selectedTab ? styles.tabActive : ""}`}
                    onClick={() => setSelectedTab(i)}
                  >
                    <Sparkles size={14} />
                    Plan {i + 1}
                  </button>
                ))}
              </div>
            )}

            {activePlan && (
              <div className={styles.planDetail}>
                <div className={styles.planHeader}>
                  <h3 className={styles.planTitle}>{activePlan.titulo ?? "Sin t\u00EDtulo"}</h3>
                  <p className={styles.planObjective}>{activePlan.objetivo ?? "Sin objetivo definido"}</p>
                </div>

                <div className={styles.mealGrid}>
                  {(["desayuno", "media_manana", "almuerzo", "merienda", "cena"] as const).map((key) => {
                    const Icon = MEAL_ICONS[key] ?? Apple
                    const value = activePlan[key]
                    return (
                      <div key={key} className={styles.mealCard}>
                        <div className={styles.mealCardHeader}>
                          <Icon size={16} />
                          <span>{MEAL_LABELS[key] ?? key}</span>
                        </div>
                        <p className={styles.mealCardContent}>
                          {value ?? "No disponible"}
                        </p>
                      </div>
                    )
                  })}
                </div>

                {activePlan.hidratacion && (
                  <div className={styles.infoSection}>
                    <div className={styles.infoSectionHeader}>
                      <Droplets size={16} />
                      <span>Hidrataci\u00F3n</span>
                    </div>
                    <p>{activePlan.hidratacion}</p>
                  </div>
                )}

                {activePlan.recomendaciones && (
                  <div className={styles.infoSection}>
                    <div className={styles.infoSectionHeader}>
                      <ClipboardList size={16} />
                      <span>Recomendaciones</span>
                    </div>
                    <p>{activePlan.recomendaciones}</p>
                  </div>
                )}

                {activePlan.notas_generales && (
                  <div className={styles.infoSection}>
                    <div className={styles.infoSectionHeader}>
                      <StickyNote size={16} />
                      <span>Notas Generales</span>
                    </div>
                    <p>{activePlan.notas_generales}</p>
                  </div>
                )}

                <button className={styles.detailBtn} onClick={() => setDetailPlan(activePlan)}>
                  <Eye size={16} />
                  Ver detalle completo
                </button>
              </div>
            )}
          </>
        )}
      </Modal>

      <Modal
        isOpen={!!detailPlan}
        onClose={() => setDetailPlan(null)}
        title={detailPlan?.titulo ?? "Detalle del Plan"}
        size="lg"
      >
        {detailPlan && (
          <div className={styles.planDetail}>
            <div className={styles.planHeader}>
              <h3 className={styles.planTitle}>{detailPlan.titulo ?? "Sin t\u00EDtulo"}</h3>
              <p className={styles.planObjective}>{detailPlan.objetivo ?? "Sin objetivo definido"}</p>
            </div>

            <div className={styles.mealGrid}>
              {(["desayuno", "media_manana", "almuerzo", "merienda", "cena"] as const).map((key) => {
                const Icon = MEAL_ICONS[key] ?? Apple
                const value = detailPlan[key]
                return (
                  <div key={key} className={styles.mealCard}>
                    <div className={styles.mealCardHeader}>
                      <Icon size={16} />
                      <span>{MEAL_LABELS[key] ?? key}</span>
                    </div>
                    <p className={styles.mealCardContent}>
                      {value ?? "No disponible"}
                    </p>
                  </div>
                )
              })}
            </div>

            {detailPlan.hidratacion && (
              <div className={styles.infoSection}>
                <div className={styles.infoSectionHeader}>
                  <Droplets size={16} />
                  <span>Hidrataci\u00F3n</span>
                </div>
                <p>{detailPlan.hidratacion}</p>
              </div>
            )}

            {detailPlan.recomendaciones && (
              <div className={styles.infoSection}>
                <div className={styles.infoSectionHeader}>
                  <ClipboardList size={16} />
                  <span>Recomendaciones</span>
                </div>
                <p>{detailPlan.recomendaciones}</p>
              </div>
            )}

            {detailPlan.notas_generales && (
              <div className={styles.infoSection}>
                <div className={styles.infoSectionHeader}>
                  <StickyNote size={16} />
                  <span>Notas Generales</span>
                </div>
                <p>{detailPlan.notas_generales}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
