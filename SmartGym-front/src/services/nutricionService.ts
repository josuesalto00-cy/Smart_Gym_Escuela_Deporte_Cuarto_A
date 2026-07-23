import { nutricionAPI } from './api'
import { personaService } from './personaService'
import type { Hidratacion } from '../features/alimentacion/alimentacion.types'

export interface ComidaAPI {
  id: number
  nombre: string
  descripcion: string
  imagen: string
  calorias: number
  proteinas: number
  carbohidratos: number
  grasas: number
}

export interface PlanAlimentacionAPI {
  id: number
  personaId: number
  objetivo: string
  fechaInicio: string
  fechaFin: string
  origen: 'PROFESIONAL' | 'IA' | 'MIXTO'
  nutricionistaId: number
  estado: 'ACTIVO' | 'FINALIZADO' | 'SUSPENDIDO'
  fechaCreacion: string
  fechaActualizacion: string
}

export interface PlanComidaAPI {
  id: number
  planAlimentacionId: number
  comidaId: number
  diaSemana: string
  horario: string
  cantidadPorPorcion: number
  unidadMedida: string
}

export interface ComidaRequest {
  nombre: string
  descripcion: string
  imagen?: string
  calorias: number
  proteinas: number
  carbohidratos: number
  grasas: number
}

export interface CreatePlanAlimentacionRequest {
  personaId: number
  objetivo: string
  fechaInicio: string
  fechaFin?: string
  origen: 'PROFESIONAL' | 'IA' | 'MIXTO'
  nutricionistaId: number
}

export interface CreatePlanComidaRequest {
  planAlimentacionId: number
  comidaId: number
  diaSemana: string
  horario: string
  cantidadPorPorcion: number
  unidadMedida: string
}

export const nutricionService = {
  // ── Comidas ──
  getAllComidas: () =>
    nutricionAPI.get<ComidaAPI[]>('/comidas/lista'),

  createComida: (data: ComidaRequest) =>
    nutricionAPI.post<ComidaAPI>('/comidas/crear', data),

  updateComida: (id: number, data: ComidaRequest) =>
    nutricionAPI.put<ComidaAPI>('/comidas/actualizar', { id, ...data }),

  deleteComida: (id: number) =>
    nutricionAPI.put('/comidas/eliminar', { id }),

  // ── Planes de Alimentación ──
  getAllPlanes: () =>
    nutricionAPI.get<PlanAlimentacionAPI[]>('/planes/lista'),

  getPlanById: (id: number) =>
    nutricionAPI.get<PlanAlimentacionAPI>(`/planes/${id}`),

  getPlanesByPersona: (personaId: number) =>
    nutricionAPI.get<PlanAlimentacionAPI[]>(`/planes/persona/${personaId}`),

  getPlanesActivosByPersona: (personaId: number) =>
    nutricionAPI.get<PlanAlimentacionAPI[]>(`/planes/activos/${personaId}`),

  getPlanesByEstado: (estado: string) =>
    nutricionAPI.get<PlanAlimentacionAPI[]>(`/planes/estado/${estado}`),

  getPlanesByNutricionista: (nutricionistaId: number) =>
    nutricionAPI.get<PlanAlimentacionAPI[]>(`/planes/nutricionista/${nutricionistaId}`),

  createPlan: (data: CreatePlanAlimentacionRequest) =>
    nutricionAPI.post<PlanAlimentacionAPI>('/planes/crear', data),

  updatePlan: (id: number, data: Partial<CreatePlanAlimentacionRequest>) =>
    nutricionAPI.put<PlanAlimentacionAPI>('/planes/actualizar', { id, ...data }),

  activarPlan: (id: number) =>
    nutricionAPI.put<PlanAlimentacionAPI>(`/planes/activar/${id}`),

  finalizarPlan: (id: number) =>
    nutricionAPI.put<PlanAlimentacionAPI>(`/planes/finalizar/${id}`),

  suspenderPlan: (id: number) =>
    nutricionAPI.put<PlanAlimentacionAPI>(`/planes/suspender/${id}`),

  // ── Plan Comidas ──
  getPlanComidas: (planId: number) =>
    nutricionAPI.get<PlanComidaAPI[]>(`/plan-comidas/plan/${planId}`),

  getPlanComidasByDia: (planId: number, diaSemana: string) =>
    nutricionAPI.get<PlanComidaAPI[]>(`/plan-comidas/plan/${planId}/dia/${diaSemana}`),

  createPlanComida: (data: CreatePlanComidaRequest) =>
    nutricionAPI.post<PlanComidaAPI>('/plan-comidas/crear', data),

  updatePlanComida: (id: number, data: Partial<CreatePlanComidaRequest>) =>
    nutricionAPI.put<PlanComidaAPI>('/plan-comidas/actualizar', { id, ...data }),

  deletePlanComida: (id: number) =>
    nutricionAPI.delete(`/plan-comidas/${id}`),

  // ── Helpers existentes ──
  getComida: (comidaId: string) =>
    nutricionAPI.get<ComidaAPI>(`/comidas/${comidaId}`),

  async getPlanCompleto(usuId: number) {
    const personaRes = await personaService.getPersonaByUsuarioId(usuId)
    const perId = personaRes.data.perId
    console.log('[Nutricion] Persona obtenida:', personaRes.data)

    const planesRes = await nutricionService.getPlanesByPersona(Number(perId))
    console.log('[Nutricion] Planes obtenidos:', planesRes.data)
    const planActivo = planesRes.data.find((p) => p.estado === 'ACTIVO')
    if (!planActivo) throw new Error('No hay plan activo')
    console.log('[Nutricion] Plan activo:', planActivo)

    const comidasRes = await nutricionService.getPlanComidas(planActivo.id)
    const planComidas = comidasRes.data
    console.log('[Nutricion] Plan comidas:', planComidas)

    const comidas: ComidaAPI[] = []
    for (const pc of planComidas) {
      const comidaRes = await nutricionService.getComida(String(pc.comidaId))
      comidas.push(comidaRes.data)
    }
    console.log('[Nutricion] Comidas detalladas:', comidas)

    return { plan: planActivo, planComidas, comidas }
  },

  // ── Hidratación ──
  getHidratacionByPersona(perId: string) {
    console.log('[Nutricion] Obteniendo hidratación para persona:', perId)
    return nutricionAPI.get<Hidratacion[]>(`/hidratacion/persona/${perId}`)
  },

  getHidratacionByPersonaYFecha(perId: string, fecha: string) {
    console.log('[Nutricion] Obteniendo hidratación para persona:', perId, 'fecha:', fecha)
    return nutricionAPI.get<Hidratacion>(`/hidratacion/persona/${perId}/fecha/${fecha}`)
  },

  registrarHidratacion(data: { personaId: number; botellasDia: number; fecha: string }) {
    console.log('[Nutricion] Registrando hidratación:', data)
    return nutricionAPI.post<Hidratacion>('/hidratacion/registrar', data)
  },
}
