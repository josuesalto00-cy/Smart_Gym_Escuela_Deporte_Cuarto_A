import axios from 'axios'
import { personaService } from './personaService'
import { clinicaService } from './clinicaService'

const aiClient = axios.create({
  baseURL: 'https://2b8gp138-3007.use2.devtunnels.ms/api/ia',
  timeout: 200000,
})

aiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('smartgym_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

aiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('smartgym_token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export interface EjemploDiaAlimentacion {
  desayuno: string
  media_manana: string
  almuerzo: string
  media_tarde: string
  cena: string
}

export interface AIPlanNutricional {
  titulo: string
  objetivo: string
  principios_clave: string[]
  ejemplo_dia_alimentacion: EjemploDiaAlimentacion
  justificacion: string
}

export interface AIAnalisisResponse {
  plan_nutricional: AIPlanNutricional
  plan_entrenamiento_semanal?: AIPlanEntrenamientoSemanal
  ejercicios_recomendados?: AIEjerciciosRecomendados
  ejercicios_a_evitar?: AIEjerciciosEvitar
  recomendaciones_seguridad?: AIRecomendacionesSeguridad
  riesgos_encontrados?: AIRiesgos
  consejos_para_mejorar_rendimiento?: AIConsejos
}

export interface AIEjercicio {
  nombre: string
  series: string
  repeticiones: string
}

export interface AIDiaEntrenamiento {
  tipo: string
  ejercicios: string[]
  justificacion: string
}

export interface AIPlanEntrenamientoSemanal {
  titulo: string
  objetivo: string
  frecuencia: string
  estructura_sesion: string[]
  dias_entrenamiento: Record<string, AIDiaEntrenamiento>
  notas_generales: string
}

export interface AIEjercicioRecomendado {
  nombre: string
  beneficio: string
}

export interface AIEjerciciosRecomendados {
  titulo: string
  descripcion: string
  lista: AIEjercicioRecomendado[]
  justificacion: string
}

export interface AIEjercicioEvitar {
  nombre: string
  razon: string
}

export interface AIEjerciciosEvitar {
  titulo: string
  descripcion: string
  lista: AIEjercicioEvitar[]
  justificacion: string
}

export interface AIRecomendacionesSeguridad {
  titulo: string
  lista: string[]
  justificacion: string
}

export interface AIRiesgos {
  titulo: string
  lista: string[]
  justificacion: string
}

export interface AIConsejos {
  titulo: string
  lista: string[]
  justificacion: string
}

export interface AIPlanRequest {
  historialIds: number[]
  trazabilidadIds: number[]
}

async function getDatosClinicosParaIA(usuId: number): Promise<AIPlanRequest> {
  const { data: persona } = await personaService.getPersonaByUsuarioId(usuId)

  let historialIds: number[] = []
  let trazabilidadIds: number[] = []

  try {
    const { data: exp } = await clinicaService.getExpedienteByPersona(persona.perId)

    try {
      const { data: hist } = await clinicaService.getHistorialByExpediente(exp.expId)
      if (Array.isArray(hist)) {
        historialIds = hist.map((h: any) => h.hisId)
      }
    } catch { /* sin historial */ }

    try {
      const { data: traj } = await clinicaService.getTrazabilidadByExpediente(exp.expId)
      if (Array.isArray(traj)) {
        trazabilidadIds = traj.map((t: any) => t.traId)
      }
    } catch { /* sin trazabilidad */ }
  } catch { /* sin expediente */ }

  return { historialIds, trazabilidadIds }
}

export interface AIPlanAlimentacion {
  titulo: string
  objetivo: string
  desayuno: string | null
  media_manana: string | null
  almuerzo: string | null
  merienda: string | null
  cena: string | null
  hidratacion: string | null
  recomendaciones: string | null
  notas_generales: string | null
}

export interface AIAnalisisCompleto {
  plan_alimentacion: AIPlanAlimentacion | null
  plan_entrenamiento_semanal: unknown
  ejercicios_recomendados: unknown
  ejercicios_a_evitar: unknown
}

export const iaService = {
  getDatosClinicosParaIA,

  async getPlanNutricion(usuId: number) {
    const body = await getDatosClinicosParaIA(usuId)
    return aiClient.post<AIAnalisisResponse>('/analisis', body)
  },

  async getPlanEntrenamiento(usuId: number): Promise<AIPlanEntrenamientoSemanal> {
    const body = await getDatosClinicosParaIA(usuId)
    const { data } = await aiClient.post<AIAnalisisResponse>('/analisis', body)
    if (!data.plan_entrenamiento_semanal) {
      throw new Error('No se pudo generar el plan de entrenamiento')
    }
    return data.plan_entrenamiento_semanal
  },

  async buscarPlanEntrenamiento(): Promise<AIPlanEntrenamientoSemanal[]> {
    try {
      const { data } = await aiClient.get('/analisis/buscar')
      if (!Array.isArray(data)) return []
      return data
        .map((item: any) => item.plan_entrenamiento_semanal)
        .filter(Boolean)
    } catch {
      return []
    }
  },
  buscarPlanNutricion(perId: number) {
    return aiClient.get<AIAnalisisResponse | AIAnalisisResponse[]>('/api/ia/analisis/buscar', {
      params: { per_id: perId },
    })
  },
  async buscarPlanAlimentacion(perId: number): Promise<AIPlanAlimentacion[]> {
    const { data } = await aiClient.get<AIAnalisisCompleto | AIAnalisisCompleto[]>('/api/ia/analisis/buscar', {
      params: { per_id: perId },
    })
    const items = Array.isArray(data) ? data : [data]
    return items
      .map((item) => item.plan_alimentacion)
      .filter((p): p is AIPlanAlimentacion => p != null)
  },
}
