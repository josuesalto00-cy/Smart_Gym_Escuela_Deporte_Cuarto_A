import { useState, useCallback, useEffect } from "react"
import type { PlanEntrenamiento, Rutina } from "../types/training"
import { iaService } from "../services/iaService"
import type { AIPlanEntrenamientoSemanal } from "../services/iaService"
import PlanDashboardPage from "../components/training/dashboard/PlanDashboardPage"
import PlanDetailPage from "../components/training/plans/PlanDetailPage"
import CreatePlanPage from "../components/training/plans/CreatePlanPage"
import RoutineDetailPage from "../components/training/routines/RoutineDetailPage"
import ExerciseCatalogPage from "../components/training/exercises/ExerciseCatalogPage"
import ExecuteRoutinePage from "../components/training/execution/ExecuteRoutinePage"
import styles from "./Training.module.css"

export type TrainingView =
  | "dashboard"
  | "create-plan"
  | "plan-detail"
  | "routine-detail"
  | "exercise-catalog"
  | "execute-routine"

interface TrainingState {
  view: TrainingView
  selectedPlanId: number | null
  selectedRoutineId: number | null
  refreshKey: number
}

export default function Training() {
  const [state, setState] = useState<TrainingState>({
    view: "dashboard",
    selectedPlanId: null,
    selectedRoutineId: null,
    refreshKey: 0,
  })

  const [existingAIPlans, setExistingAIPlans] = useState<AIPlanEntrenamientoSemanal[]>([])
  const [loadingExistingAI, setLoadingExistingAI] = useState(true)
  const [aiSearchResults, setAiSearchResults] = useState<AIPlanEntrenamientoSemanal[]>([])
  const [searchingAI, setSearchingAI] = useState(false)
  const [showSearchResults, setShowSearchResults] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function fetchExistingPlan() {
      try {
        setLoadingExistingAI(true)
        const plans = await iaService.buscarPlanEntrenamiento()
        if (!cancelled) setExistingAIPlans(plans)
      } catch {
        if (!cancelled) setExistingAIPlans([])
      } finally {
        if (!cancelled) setLoadingExistingAI(false)
      }
    }
    fetchExistingPlan()
    return () => { cancelled = true }
  }, [])

  const handleSearchAIPlans = useCallback(async () => {
    setSearchingAI(true)
    setShowSearchResults(true)
    try {
      const results = await iaService.buscarPlanEntrenamiento()
      setAiSearchResults(results)
    } catch {
      setAiSearchResults([])
    } finally {
      setSearchingAI(false)
    }
  }, [])

  const handleCloseSearchResults = useCallback(() => {
    setShowSearchResults(false)
    setAiSearchResults([])
  }, [])

  const navigateTo = useCallback(
    (
      view: TrainingView,
      planId?: number | null,
      routineId?: number | null
    ) => {
      setState((prev) => ({
        view,
        selectedPlanId: planId ?? prev.selectedPlanId,
        selectedRoutineId: routineId ?? null,
        refreshKey: view === "dashboard" ? prev.refreshKey + 1 : prev.refreshKey,
      }))
    },
    []
  )

  const goDashboard = useCallback(() => {
    navigateTo("dashboard")
  }, [navigateTo])

  const goPlanDetail = useCallback(
    (planId: number) => {
      navigateTo("plan-detail", planId)
    },
    [navigateTo]
  )

  const goCreatePlan = useCallback(() => {
    navigateTo("create-plan")
  }, [navigateTo])

  const goRoutineDetail = useCallback(
    (planId: number, routineId: number) => {
      setState((prev) => ({
        view: "routine-detail",
        selectedPlanId: planId,
        selectedRoutineId: routineId,
        refreshKey: prev.refreshKey,
      }))
    },
    []
  )

  const goExerciseCatalog = useCallback(() => {
    navigateTo("exercise-catalog")
  }, [navigateTo])

  const goExecuteRoutine = useCallback(
    (planId: number, routineId: number) => {
      setState((prev) => ({
        view: "execute-routine",
        selectedPlanId: planId,
        selectedRoutineId: routineId,
        refreshKey: prev.refreshKey,
      }))
    },
    []
  )

  const handlePlanCreated = useCallback(
    (plan: PlanEntrenamiento) => {
      goPlanDetail(plan.id)
    },
    [goPlanDetail]
  )

  const handleRoutineSaved = useCallback(
    (planId: number, _rutina: Rutina) => {
      goPlanDetail(planId)
    },
    [goPlanDetail]
  )

  return (
    <div className={styles.page}>
      {state.view === "dashboard" && (
        <PlanDashboardPage
          key={state.refreshKey}
          onSelectPlan={goPlanDetail}
          onCreatePlan={goCreatePlan}
          onViewExercises={goExerciseCatalog}
          existingAIPlans={existingAIPlans}
          loadingExistingAI={loadingExistingAI}
          onSearchAIPlans={handleSearchAIPlans}
          searchingAI={searchingAI}
          aiSearchResults={aiSearchResults}
          showSearchResults={showSearchResults}
          onCloseSearchResults={handleCloseSearchResults}
        />
      )}

      {state.view === "create-plan" && (
        <CreatePlanPage
          onBack={goDashboard}
          onPlanCreated={handlePlanCreated}
        />
      )}

      {state.view === "plan-detail" && state.selectedPlanId && (
        <PlanDetailPage
          planId={state.selectedPlanId}
          onBack={goDashboard}
          onEditPlan={(id) => goPlanDetail(id)}
          onSelectRoutine={goRoutineDetail}
          onExecuteRoutine={goExecuteRoutine}
          onViewExercises={goExerciseCatalog}
          onRoutineSaved={handleRoutineSaved}
        />
      )}

      {state.view === "routine-detail" &&
        state.selectedPlanId &&
        state.selectedRoutineId && (
          <RoutineDetailPage
            planId={state.selectedPlanId}
            routineId={state.selectedRoutineId}
            onBack={() => goPlanDetail(state.selectedPlanId!)}
            onExecute={(rId) =>
              goExecuteRoutine(state.selectedPlanId!, rId)
            }
            onSaved={(r) =>
              handleRoutineSaved(state.selectedPlanId!, r)
            }
          />
        )}

      {state.view === "exercise-catalog" && (
        <ExerciseCatalogPage onBack={goDashboard} />
      )}

      {state.view === "execute-routine" &&
        state.selectedPlanId &&
        state.selectedRoutineId && (
          <ExecuteRoutinePage
            planId={state.selectedPlanId}
            routineId={state.selectedRoutineId}
            onBack={() =>
              goRoutineDetail(state.selectedPlanId!, state.selectedRoutineId!)
            }
            onFinish={goDashboard}
          />
        )}
    </div>
  )
}
