import { useState, useEffect, useCallback } from "react"
import { usePersona } from "../contexts/PersonaContext"
import { clinicaService } from "../services/clinicaService"
import type { Expediente } from "../types/progress"

export function useExpediente() {
  const { persona } = usePersona()
  const [expediente, setExpediente] = useState<Expediente | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    if (!persona?.perId) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      let exp: Expediente

      try {
        const res = await clinicaService.getExpedienteByPersona(persona.perId)
        exp = res.data
      } catch {
        const res = await clinicaService.createExpediente({
          perId: persona.perId,
          expAptoEntrenar: true,
          expObservaciones: "",
          expProximaRevision: "",
        })
        exp = res.data
      }

      setExpediente(exp)
    } catch {
      setError("Error al cargar o crear el expediente.")
    } finally {
      setLoading(false)
    }
  }, [persona?.perId])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { expediente, loading, error, refetch: fetchData }
}
