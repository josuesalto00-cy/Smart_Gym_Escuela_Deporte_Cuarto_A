export type ReservationType = "consulta" | "nutricion" | "fisioterapia" | "crossfit" | "yoga" | "spinning"

export type ReservationStatus = "pendiente" | "confirmada" | "cancelada" | "finalizada"

export type PlaceStatus = "disponible" | "completo" | "mantenimiento"

export type ScheduleDay = "lunes" | "martes" | "miercoles" | "jueves" | "viernes" | "sabado" | "domingo"

export type DateFilter = "hoy" | "esta_semana" | "este_mes" | "personalizado"

export type TabType = "deportivas" | "medicas" | "espacios" | "lugares" | "historial"

export type ActionMenuOption = "ver" | "editar" | "cancelar" | "reprogramar" | "duplicar"

export type HistoryAction = "ver" | "repetir" | "eliminar"

export interface ReservationProfessional {
  id: string
  nombre: string
  avatar?: string
  especialidad?: string
}

export interface Reservation {
  id: string
  profesional: ReservationProfessional
  usuario: string
  fecha: string
  horaInicio: string
  horaFin: string
  tipo: ReservationType
  estado: ReservationStatus
  comentario?: string
}

export interface ProfessionalSchedule {
  id: string
  profesionalId: string
  dia: ScheduleDay
  horaInicio: string
  horaFin: string
  duracion: number
  estado: "activo" | "inactivo"
}

export interface Place {
  id: string
  nombre: string
  descripcion: string
  capacidad: number
  estado: PlaceStatus
  horarios: ProfessionalSchedule[]
  cuposDisponibles: number
  imagenUrl?: string
}

export interface PlaceReservation {
  id: string
  usuario: string
  placeId: string
  estado: ReservationStatus
  fechaCreacion: string
}

export interface ReservationStatsData {
  total: number
  totalLabel: string
  totalTooltip?: string
  hoy: number
  hoyLabel: string
  cuposDisponibles: number
  cuposLabel: string
  asistencia: number
  asistenciaLabel: string
}

export interface ReservationFiltersData {
  tipo: ReservationType | "todos"
  estado: ReservationStatus | "todos"
  fecha: DateFilter
}

export interface LugarResponse {
  lug_id: number
  lug_nombre: string
  lug_descripcion: string
  lug_capacidad: number
  lug_estado: boolean
  lug_dia_disponibles: string
  lug_hora_inicio: string
  lug_hora_fin: string
  lug_cupos_disponibles: number
  lug_imagen_url?: string
}

export interface ReservaProfesionalRequest {
  profesional_id: number
  profesional_nombre: string
  usuario_id: number
  fecha_reserva: string
  res_hora_inicio: string
  res_hora_fin: string
  res_tipo: string
  res_estado: string
  res_comentario?: string
}

export interface ReservaProfesionalResponse {
  res_prof_id: number
  usu_id: number
  profesional_nombre: string | null
  fecha_reserva: string
  mensaje: string
}

export interface EntrenadorResponse {
  entId: number
  perId: number
  entEspecialidad: string
  entProfesion: string
  entExperiencia: string
}

export interface ProfesionalMedicoResponse {
  medUsuId: number
  perId: number
  medNumeroLicencia: string
  medEspecialidad: string
}

export interface ProfesionalOption {
  id: string
  nombre: string
  especialidad: string
  tipo: "entrenador" | "medico"
}

export interface ReservaProfesionalGetResponse {
  res_prof_id: number
  profesional_id: number
  profesional_nombre: string | null
  usu_id: number
  fecha_reserva: string
  res_hora_inicio: string
  res_hora_fin: string
  res_tipo: string
  res_estado: string
  res_comentario: string | null
  mensaje: string
}

export interface ReservaLugarRequest {
  per_id: number
  usu_id: number
  lug_id: number
  res_lug_cantidad: number
  res_lug_estado: string
  res_lug_fecha_creacion: string
}

export interface ReservaLugarResponse {
  res_lug_id: number
  per_id: number
  lug_id: number
  res_lug_estado: string
  res_lug_fecha_creacion: string
  mensaje: string
}

export interface ReservaLugarGetResponse {
  res_lug_id: number
  per_id: number
  lug_id: number
  res_lug_cantidad: number
  res_lug_estado: string
  res_lug_fecha_creacion: string
  mensaje: string | null
  persona: {
    per_id: number | null
    per_nombres: string | null
    per_apellidos: string | null
  }
}
