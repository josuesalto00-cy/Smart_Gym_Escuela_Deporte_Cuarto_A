import { entrenamientoAPI } from "./api"
import type {
  PlanEntrenamiento,
  Rutina,
  RutinaEjercicio,
  Ejercicio,
  EjecucionRutina,
  CreatePlanPayload,
  CreateRutinaPayload,
  CreateRutinaEjercicioPayload,
  DashboardStats,
} from "../types/training"
import type { AIPlanEntrenamientoSemanal } from "./iaService"

export interface CreateEjercicioPayload {
  id?: number
  nombre: string
  descripcion: string
  grupoMuscular: string
  tipo: string
  equipo: string
  imagen?: string
}

function toAPIEjercicioPayload(data: CreateRutinaEjercicioPayload) {
  return {
    rutId: data.rut_id,
    ejeId: data.eje_id,
    series: data.rut_eje_series,
    repeticiones: data.rut_eje_repeticiones,
    peso: data.rut_eje_peso ?? null,
    descansoSeg: data.rut_eje_descanso_seg,
    orden: data.rut_eje_orden,
    observacion: data.rut_eje_observacion ?? null,
  }
}

function fromAPIEjercicioResponse(api: any): RutinaEjercicio {
  return {
    rut_eje_id: api.id,
    rut_id: api.rutId,
    eje_id: api.ejeId,
    rut_eje_series: api.series,
    rut_eje_repeticiones: api.repeticiones,
    rut_eje_peso: api.peso,
    rut_eje_descanso_seg: api.descansoSeg,
    rut_eje_orden: api.orden,
    rut_eje_observacion: api.observacion,
    rut_eje_tiempo_min: api.tiempoMin,
  }
}

function fromAPIEjercicioUpdatePayload(rutEjeId: number, data: Partial<CreateRutinaEjercicioPayload>) {
  const payload: Record<string, any> = { id: rutEjeId }
  if (data.rut_eje_series !== undefined) payload.series = data.rut_eje_series
  if (data.rut_eje_repeticiones !== undefined) payload.repeticiones = data.rut_eje_repeticiones
  if (data.rut_eje_peso !== undefined) payload.peso = data.rut_eje_peso
  if (data.rut_eje_descanso_seg !== undefined) payload.descansoSeg = data.rut_eje_descanso_seg
  if (data.rut_eje_orden !== undefined) payload.orden = data.rut_eje_orden
  if (data.rut_eje_observacion !== undefined) payload.observacion = data.rut_eje_observacion
  return payload
}

export const entrenamientoService = {
  getDashboardStats: async (): Promise<DashboardStats> => {
    const res = await entrenamientoAPI.get("/dashboard/stats")
    return res.data
  },

  getPlanes: async (params?: {
    estado?: string
    nivel?: string
    buscar?: string
  }): Promise<PlanEntrenamiento[]> => {
    const res = await entrenamientoAPI.get("/plan-entrenamiento/lista", { params })
    return res.data
  },

  getPlanById: async (id: number): Promise<PlanEntrenamiento> => {
    const res = await entrenamientoAPI.get(`/plan-entrenamiento/buscar/${id}`)
    return res.data
  },

  createPlan: async (data: CreatePlanPayload): Promise<PlanEntrenamiento> => {
    const res = await entrenamientoAPI.post("/plan-entrenamiento/crear", data)
    return res.data
  },

  updatePlan: async (
    id: number,
    data: Partial<CreatePlanPayload>
  ): Promise<PlanEntrenamiento> => {
    const res = await entrenamientoAPI.put(`/planes/${id}`, data)
    return res.data
  },

  deletePlan: async (id: number): Promise<void> => {
    await entrenamientoAPI.delete(`/planes/${id}`)
  },

  duplicatePlan: async (id: number): Promise<PlanEntrenamiento> => {
    const res = await entrenamientoAPI.post(`/planes/${id}/duplicar`)
    return res.data
  },

  getRutinasByPlan: async (planId: number): Promise<Rutina[]> => {
    const res = await entrenamientoAPI.get("/rutina/lista", { params: { plaId: planId } })
    return res.data
  },

  getRutinaById: async (
    planId: number,
    rutinaId: number
  ): Promise<Rutina> => {
    const res = await entrenamientoAPI.get(
      `/rutina/buscar/${rutinaId}`
    )
    const rutina = res.data

    try {
      const ejRes = await entrenamientoAPI.get("/rutina-ejercicio/lista", {
        params: { rutId: rutinaId },
      })
      const ejData = Array.isArray(ejRes.data) ? ejRes.data : []
      const mapped = ejData.map(fromAPIEjercicioResponse)

      const ejerciciosWithDetails = await Promise.all(
        mapped.map(async (ej) => {
          try {
            const ejDetail = await entrenamientoAPI.get(`/ejercicio/buscar/${ej.eje_id}`)
            return { ...ej, ejercicio: ejDetail.data }
          } catch {
            return ej
          }
        })
      )
      rutina.ejercicios = ejerciciosWithDetails
    } catch {
      rutina.ejercicios = rutina.ejercicios || []
    }

    return rutina
  },

  createRutina: async (
    data: CreateRutinaPayload
  ): Promise<Rutina> => {
    const res = await entrenamientoAPI.post("/rutina/crear", data)
    return res.data
  },

  updateRutina: async (
    rutinaId: number,
    data: Partial<CreateRutinaPayload>
  ): Promise<Rutina> => {
    const res = await entrenamientoAPI.put("/rutina/actualizar", { id: rutinaId, ...data })
    return res.data
  },

  deleteRutina: async (rutinaId: number): Promise<void> => {
    await entrenamientoAPI.delete(`/rutina/eliminar/${rutinaId}`)
  },

  addEjercicioToRutina: async (
    data: CreateRutinaEjercicioPayload
  ): Promise<RutinaEjercicio> => {
    const res = await entrenamientoAPI.post("/rutina-ejercicio/crear", toAPIEjercicioPayload(data))
    return fromAPIEjercicioResponse(res.data)
  },

  updateEjercicioInRutina: async (
    rutEjeId: number,
    data: Partial<CreateRutinaEjercicioPayload>
  ): Promise<RutinaEjercicio> => {
    const res = await entrenamientoAPI.put(
      "/rutina-ejercicio/actualizar",
      fromAPIEjercicioUpdatePayload(rutEjeId, data)
    )
    return fromAPIEjercicioResponse(res.data)
  },

  removeEjercicioFromRutina: async (rutEjeId: number): Promise<void> => {
    await entrenamientoAPI.delete(`/rutina-ejercicio/eliminar/${rutEjeId}`)
  },

  removeAllEjerciciosFromRutina: async (rutinaId: number): Promise<void> => {
    await entrenamientoAPI.delete(`/rutina-ejercicio/eliminar-rutina/${rutinaId}`)
  },

  getEjercicios: async (params?: {
    grupo_muscular?: string
    tipo?: string
    buscar?: string
  }): Promise<Ejercicio[]> => {
    const res = await entrenamientoAPI.get("/ejercicio/lista", { params })
    return res.data
  },

  getEjercicioById: async (id: number): Promise<Ejercicio> => {
    const res = await entrenamientoAPI.get(`/ejercicio/buscar/${id}`)
    return res.data
  },

  createEjercicio: async (data: CreateEjercicioPayload): Promise<Ejercicio> => {
    const res = await entrenamientoAPI.post("/ejercicio/crear", data)
    return res.data
  },

  updateEjercicio: async (id: number, data: Partial<CreateEjercicioPayload>): Promise<Ejercicio> => {
    const res = await entrenamientoAPI.put("/ejercicio/actualizar", data)
    return res.data
  },

  deleteEjercicio: async (id: number): Promise<void> => {
    await entrenamientoAPI.delete(`/ejercicio/eliminar/${id}`)
  },

  startExecution: async (
    rutinaId: number
  ): Promise<{ ejecucion_id: number }> => {
    const res = await entrenamientoAPI.post(`/ejecucion/iniciar`, {
      rutinaId: rutinaId,
    })
    return res.data
  },

  saveSetExecution: async (
    data: Omit<EjecucionRutina, "eje_rut_id" | "eje_rut_fecha">
  ): Promise<EjecucionRutina> => {
    const res = await entrenamientoAPI.post("/ejecucion/serie", data)
    return res.data
  },

  finishExecution: async (
    ejecucionId: number
  ): Promise<void> => {
    await entrenamientoAPI.post(`/ejecucion/${ejecucionId}/finalizar`)
  },

  getExecutionHistory: async (
    rutinaId: number
  ): Promise<EjecucionRutina[]> => {
    const res = await entrenamientoAPI.get(
      `/ejecucion/historial/${rutinaId}`
    )
    return res.data
  },

  saveIAPlan: async (
    planData: AIPlanEntrenamientoSemanal
  ): Promise<PlanEntrenamiento> => {
    const res = await entrenamientoAPI.post("/planes/guardar-ia", planData)
    return res.data
  },
}
