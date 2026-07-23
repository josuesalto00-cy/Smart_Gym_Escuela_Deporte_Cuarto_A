export type AdminRole = "ADMINISTRADOR" | "USUARIO" | "ENTRENADOR" | "MEDICO"

export interface AdminUser {
  id: number
  correo: string
  nickName: string
  imagen: string
  roles: AdminRole[]
  estado: "activo" | "inactivo"
  fechaRegistro: string
}

export interface AdminStats {
  totalUsuarios: number
  usuariosActivos: number
  usuariosNuevosMes: number
  totalReservasMes: number
  asistenciaPromedio: number
  distribucionRoles: Record<AdminRole, number>
}

export interface AdminContentItem {
  id: number
  nombre: string
  tipo: "seccion" | "ejercicio" | "rutina"
  descripcion: string
  estado: "activo" | "inactivo"
}

export interface AdminReportRow {
  id: number
  titulo: string
  tipo: "asistencia" | "reservas" | "progreso" | "nutricion"
  fecha: string
  valor: number
  estado: "completado" | "pendiente"
}

export interface AdminChartData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    backgroundColor?: string[]
    borderColor?: string[]
    borderWidth?: number
  }[]
}

export interface AdminReportDashboard {
  id: number
  titulo: string
  descripcion: string
  tipo: "bar" | "doughnut"
  metrica: string
  chartData: AdminChartData
}

export const ROLE_BADGE_VARIANT: Record<AdminRole, "error" | "info" | "warning" | "success" | "primary"> = {
  ADMINISTRADOR: "error",
  USUARIO: "success",
  ENTRENADOR: "warning",
  MEDICO: "info",
}

export const ROLE_LABELS: Record<AdminRole, string> = {
  ADMINISTRADOR: "Administrador",
  USUARIO: "Usuario",
  ENTRENADOR: "Entrenador",
  MEDICO: "Médico",
}
