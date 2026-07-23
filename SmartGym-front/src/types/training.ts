export type PlanEstado = "ACTIVO" | "PENDIENTE" | "PENDIENTE_APROBACION" | "FINALIZADO" | "SUSPENDIDO"
export type PlanOrigen = "IA" | "PROFESIONAL"
export type PlanNivel = "PRINCIPIANTE" | "INTERMEDIO" | "AVANZADO"
export type UnidadDuracion = "SEMANA" | "MESES"

export type EjercicioGrupoMuscular =
  | "PECHO" | "ESPALDA" | "PIERNAS" | "HOMBROS"
  | "BRAZOS" | "ABDOMEN" | "GLUTEOS" | "FULL_BODY" | "CARDIO"

export type EjercicioTipo = "MAQUINA" | "PESO_LIBRE" | "CARDIO"

export type EjercicioEstado = "COMPLETADO" | "PARCIAL" | "OMITIDO" | "PENDIENTE"

export interface PlanEntrenamiento {
  id: number
  perId: number
  plaOrigen: PlanOrigen
  entId: number
  plaAprobadoPor: number | null
  plaObjetivo: string
  plaNivel: PlanNivel
  plaDuracion: number
  plaUnidadDuracion: UnidadDuracion
  plaFechaInicio: string
  plaFechaFin: string
  plaEstado: PlanEstado
  plaObservaciones?: string
  plaEstadoBorrar?: boolean
  profesionalNombre?: string
  profesionalAvatar?: string
  rutinas?: Rutina[]
}

export interface Entrenador {
  entId: number
  perId: number
  entEspecialidad: string
  entProfesion: string
  entExperiencia: string
}

export interface Rutina {
  id: number
  plaId: number
  nombre: string
  diaSemana: string
  grupoMuscular: string
  observacion?: string
  ejercicios?: RutinaEjercicio[]
}

export interface RutinaEjercicio {
  rut_eje_id: number
  rut_id: number
  eje_id: number
  rut_eje_series: number
  rut_eje_repeticiones: number
  rut_eje_peso: number | null
  rut_eje_descanso_seg: number
  rut_eje_tiempo_min: number | null
  rut_eje_orden: number
  rut_eje_observacion?: string
  ejercicio?: Ejercicio
}

export interface Ejercicio {
  id: number
  nombre: string
  descripcion: string
  grupoMuscular: EjercicioGrupoMuscular
  tipo: EjercicioTipo
  equipo: string
  imagen?: string
}

export interface EjecucionRutina {
  eje_rut_id: number
  rut_eje_id: number
  per_id: number
  eje_rut_fecha: string
  eje_rut_series_realizadas: number
  eje_rut_repeticiones_real: number
  eje_rut_peso_real: number | null
  eje_rut_descanso_real: number
  eje_rut_tiempo_real: number | null
  eje_rut_estado: EjercicioEstado
}

export interface CreatePlanPayload {
  perId: number
  plaOrigen: PlanOrigen
  entId?: number
  plaObjetivo: string
  plaNivel: PlanNivel
  plaDuracion: number
  plaUnidadDuracion: UnidadDuracion
  plaFechaInicio: string
  plaFechaFin: string
  plaObservaciones?: string
}

export interface CreateRutinaPayload {
  plaId: number
  nombre: string
  diaSemana: string
  grupoMuscular: string
  observacion?: string
}

export interface CreateRutinaEjercicioPayload {
  rut_id: number
  eje_id: number
  rut_eje_series: number
  rut_eje_repeticiones: number
  rut_eje_peso?: number
  rut_eje_descanso_seg: number
  rut_eje_tiempo_min?: number
  rut_eje_orden: number
  rut_eje_observacion?: string
}

export interface DashboardStats {
  totalPlanes: number
  planesActivos: number
  planesPendientes: number
  totalRutinas: number
  totalEjercicios: number
}

export const MUSCLE_GROUP_LABELS: Record<EjercicioGrupoMuscular, string> = {
  PECHO: "Pecho",
  ESPALDA: "Espalda",
  PIERNAS: "Piernas",
  HOMBROS: "Hombros",
  BRAZOS: "Brazos",
  ABDOMEN: "Abdomen",
  GLUTEOS: "Glúteos",
  FULL_BODY: "Full Body",
  CARDIO: "Cardio",
}

export const MUSCLE_GROUP_COLORS: Record<EjercicioGrupoMuscular, string> = {
  PECHO: "#EF4444",
  ESPALDA: "#3B82F6",
  PIERNAS: "#22C55E",
  HOMBROS: "#F59E0B",
  BRAZOS: "#8B5CF6",
  ABDOMEN: "#EC4899",
  GLUTEOS: "#14B8A6",
  FULL_BODY: "#6366F1",
  CARDIO: "#F97316",
}

export const PLAN_ESTADO_LABELS: Record<PlanEstado, string> = {
  ACTIVO: "Activo",
  PENDIENTE: "Pendiente",
  PENDIENTE_APROBACION: "Pendiente Aprobación",
  FINALIZADO: "Finalizado",
  SUSPENDIDO: "Suspendido",
}

export const NIVEL_LABELS: Record<PlanNivel, string> = {
  PRINCIPIANTE: "Principiante",
  INTERMEDIO: "Intermedio",
  AVANZADO: "Avanzado",
}

export const DIA_SEMANA_OPTIONS = [
  { value: "lunes", label: "Lunes" },
  { value: "martes", label: "Martes" },
  { value: "miercoles", label: "Miércoles" },
  { value: "jueves", label: "Jueves" },
  { value: "viernes", label: "Viernes" },
  { value: "sabado", label: "Sábado" },
  { value: "domingo", label: "Domingo" },
]
