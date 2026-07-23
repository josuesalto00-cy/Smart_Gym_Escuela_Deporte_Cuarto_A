import { useState, useEffect, useCallback } from "react"
import { asistenciaService, type Asistencia, type PersonaBasica } from "../services/asistenciaService"

export function useAsistencia() {
  const [asistencias, setAsistencias] = useState<Asistencia[]>([])
  const [activas, setActivas] = useState<Asistencia[]>([])
  const [personas, setPersonas] = useState<PersonaBasica[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const cargarAsistencias = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [resActivas, resTodas] = await Promise.all([
        asistenciaService.obtenerAsistenciasActivas(),
        asistenciaService.obtenerTodasLasAsistencias(),
      ])
      setActivas(resActivas.data)
      setAsistencias(resTodas.data)
    } catch {
      try {
        const resActivas = await asistenciaService.obtenerAsistenciasActivas()
        setActivas(resActivas.data)
        setAsistencias(resActivas.data)
      } catch {
        setError("Error al cargar las asistencias.")
      }
    } finally {
      setLoading(false)
    }
  }, [])

  const cargarPersonas = useCallback(async () => {
    try {
      const res = await asistenciaService.getPersonas()
      setPersonas(res.data)
    } catch {
      setPersonas([])
    }
  }, [])

  useEffect(() => {
    cargarAsistencias()
    cargarPersonas()
  }, [cargarAsistencias, cargarPersonas])

  const registrarEntrada = useCallback(async (perId: number) => {
    try {
      const res = await asistenciaService.registrarEntrada(perId)
      await cargarAsistencias()
      return { success: true, data: res.data }
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: string } })?.response?.data || "Error al registrar entrada."
      return { success: false, message: msg }
    }
  }, [cargarAsistencias])

  const registrarSalida = useCallback(async (perId: number) => {
    try {
      const res = await asistenciaService.registrarSalida(perId)
      await cargarAsistencias()
      return { success: true, data: res.data }
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: string } })?.response?.data || "Error al registrar salida."
      return { success: false, message: msg }
    }
  }, [cargarAsistencias])

  const nombrePersona = useCallback((perId: number) => {
    const found = personas.find((p) => p.perId === perId)
    return found ? `${found.perNombres} ${found.perApellidos}` : `#${perId}`
  }, [personas])

  const tieneAsistenciaActiva = useCallback((perId: number) => {
    return activas.some((a) => a.perId === perId)
  }, [activas])

  return {
    asistencias,
    activas,
    personas,
    loading,
    error,
    cargarAsistencias,
    registrarEntrada,
    registrarSalida,
    nombrePersona,
    tieneAsistenciaActiva,
  }
}
