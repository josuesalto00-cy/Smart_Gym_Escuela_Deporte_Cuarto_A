import { useState, useEffect, useCallback } from "react"
import { useAuth } from "../contexts/AuthContext"
import { personaService } from "../services/personaService"
import { clinicaService } from "../services/clinicaService"
import type { Expediente, MedicionCorporal } from "../types/progress"

export function useProgress() {
  const { user } = useAuth()
  const [expediente, setExpediente] = useState<Expediente | null>(null)
  const [mediciones, setMediciones] = useState<MedicionCorporal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    if (!user) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      let persona
      try {
        const res = await personaService.getPersonaByUsuarioId(user.id)
        persona = res.data
        console.log("[Progress] Persona:", persona)
      } catch (err) {
        console.warn("[Progress] No se pudo obtener persona:", err)
        setError("No se encontró tu perfil. Completa tu registro primero.")
        return
      }

      let exp
      try {
        const res = await clinicaService.getExpedienteByPersona(persona.perId)
        exp = res.data
        console.log("[Progress] Expediente:", exp)
      } catch (err) {
        console.warn("[Progress] No se pudo obtener expediente:", err)
        setExpediente(null)
        setMediciones([])
        return
      }

      setExpediente(exp)

      try {
        const res = await clinicaService.getTrazabilidadByExpediente(exp.expId)
        console.log("[Progress] Trazabilidad:", res.data)
        setMediciones(Array.isArray(res.data) ? res.data : [])
      } catch (err) {
        console.warn("[Progress] No se pudo obtener trazabilidad:", err)
        setMediciones([])
      }
    } catch (err) {
      console.error("[Progress] Error inesperado:", err)
      setError("Error al cargar los datos. Intenta de nuevo.")
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const latest = mediciones.length > 0 ? mediciones[mediciones.length - 1] : null

  return { expediente, mediciones, latest, loading, error, refetch: fetchData }
}
