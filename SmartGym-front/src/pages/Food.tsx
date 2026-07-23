import { useState, useEffect, useCallback } from "react"
import type { AIPlanAlimentacion } from "../services/iaService"
import { iaService } from "../services/iaService"
import { nutricionService } from "../services/nutricionService"
import type { PlanAlimentacion } from "../features/alimentacion/alimentacion.types"
import { useAuth } from "../contexts/AuthContext"
import { usePersona } from "../contexts/PersonaContext"
import FoodDashboardPage from "../components/food/dashboard/FoodDashboardPage"

export default function Food() {
  const { user } = useAuth()
  const { persona } = usePersona()
  const [existingAIPlans, setExistingAIPlans] = useState<AIPlanAlimentacion[]>([])
  const [aiSearchResults, setAiSearchResults] = useState<AIPlanAlimentacion[]>([])
  const [searchingAI, setSearchingAI] = useState(false)
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [nutricionPlanes, setNutricionPlanes] = useState<PlanAlimentacion[]>([])
  const [loadingPlanes, setLoadingPlanes] = useState(true)

  useEffect(() => {
    if (!persona?.perId) return
    let cancelled = false

    Promise.all([
      iaService.buscarPlanAlimentacion(persona.perId).catch(() => []),
      nutricionService.getAllPlanes().then((r) => {
        const all = r.data ?? []
        return all.filter((p) => String(p.pla_per_id) === String(persona.perId))
      }).catch(() => []),
    ]).then(([aiPlanes, nPlanes]) => {
      if (!cancelled) {
        setExistingAIPlans(aiPlanes)
        setNutricionPlanes(nPlanes)
        setLoadingPlanes(false)
      }
    })

    return () => { cancelled = true }
  }, [persona?.perId])

  const handleSearchAIPlans = useCallback(async () => {
    if (!persona?.perId) return
    setSearchingAI(true)
    try {
      const results = await iaService.buscarPlanAlimentacion(persona.perId)
      setAiSearchResults(results)
      setShowSearchResults(true)
      setExistingAIPlans(results)
    } catch {
      setAiSearchResults([])
      setShowSearchResults(true)
    } finally {
      setSearchingAI(false)
    }
  }, [persona?.perId])

  return (
    <FoodDashboardPage
      existingAIPlans={existingAIPlans}
      aiSearchResults={aiSearchResults}
      searchingAI={searchingAI}
      showSearchResults={showSearchResults}
      onSearchAIPlans={handleSearchAIPlans}
      onCloseSearchResults={() => setShowSearchResults(false)}
      userName={user?.nickName ?? ""}
      nutricionPlanes={nutricionPlanes}
      loadingPlanes={loadingPlanes}
    />
  )
}
