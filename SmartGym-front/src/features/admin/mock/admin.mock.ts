import type { AdminUser, AdminStats, AdminContentItem, AdminReportRow } from "../types/admin.types"

export const MOCK_USERS: AdminUser[] = [
  { id: 1, correo: "admin@smartgym.com", nickName: "AdminGeneral", imagen: "", roles: ["ADMINISTRADOR"], estado: "activo", fechaRegistro: "2025-01-15" },
  { id: 2, correo: "carlos.martinez@smartgym.com", nickName: "CarlosMT", imagen: "", roles: ["ENTRENADOR"], estado: "activo", fechaRegistro: "2025-02-10" },
  { id: 3, correo: "laura.lopez@smartgym.com", nickName: "LauraLZ", imagen: "", roles: ["MEDICO"], estado: "activo", fechaRegistro: "2025-02-20" },
  { id: 4, correo: "pedro.sanchez@smartgym.com", nickName: "PedroSZ", imagen: "", roles: ["MEDICO"], estado: "activo", fechaRegistro: "2025-03-05" },
  { id: 5, correo: "maria.garcia@smartgym.com", nickName: "MariaGC", imagen: "", roles: ["USUARIO"], estado: "activo", fechaRegistro: "2025-03-12" },
  { id: 6, correo: "jose.rodriguez@smartgym.com", nickName: "JoseRZ", imagen: "", roles: ["USUARIO"], estado: "activo", fechaRegistro: "2025-04-01" },
  { id: 7, correo: "ana.morales@smartgym.com", nickName: "AnaMR", imagen: "", roles: ["ENTRENADOR", "MEDICO"], estado: "activo", fechaRegistro: "2025-04-15" },
  { id: 8, correo: "diego.hernandez@smartgym.com", nickName: "DiegoHZ", imagen: "", roles: ["USUARIO"], estado: "inactivo", fechaRegistro: "2025-05-02" },
  { id: 9, correo: "sofia.ramirez@smartgym.com", nickName: "SofiaRM", imagen: "", roles: ["MEDICO"], estado: "activo", fechaRegistro: "2025-05-20" },
  { id: 10, correo: "luis.torres@smartgym.com", nickName: "LuisTR", imagen: "", roles: ["USUARIO"], estado: "activo", fechaRegistro: "2025-06-10" },
  { id: 11, correo: "elena.vargas@smartgym.com", nickName: "ElenaVG", imagen: "", roles: ["ENTRENADOR"], estado: "activo", fechaRegistro: "2025-06-25" },
  { id: 12, correo: "raul.castro@smartgym.com", nickName: "RaulCT", imagen: "", roles: ["USUARIO"], estado: "inactivo", fechaRegistro: "2025-07-05" },
]

export const MOCK_STATS: AdminStats = {
  totalUsuarios: 12,
  usuariosActivos: 10,
  usuariosNuevosMes: 3,
  totalReservasMes: 48,
  asistenciaPromedio: 78,
  distribucionRoles: {
    ADMINISTRADOR: 1,
    USUARIO: 5,
    ENTRENADOR: 3,
    MEDICO: 3,
  },
}

export const MOCK_CONTENT: AdminContentItem[] = [
  { id: 1, nombre: "Fuerza Superior", tipo: "seccion", descripcion: "Ejercicios de tren superior", estado: "activo" },
  { id: 2, nombre: "Cardio HIIT", tipo: "seccion", descripcion: "Entrenamiento de intervalos", estado: "activo" },
  { id: 3, nombre: "Yoga Flow", tipo: "seccion", descripcion: "Sesiones de yoga dinámico", estado: "activo" },
  { id: 4, nombre: "Press de Banca", tipo: "ejercicio", descripcion: "Ejercicio compuesto de pecho", estado: "activo" },
  { id: 5, nombre: "Sentadilla", tipo: "ejercicio", descripcion: "Ejercicio compuesto de piernas", estado: "activo" },
  { id: 6, nombre: "Dominadas", tipo: "ejercicio", descripcion: "Ejercicio de espalda con peso corporal", estado: "activo" },
  { id: 7, nombre: "Plancha Abdominal", tipo: "ejercicio", descripcion: "Isométrico de core", estado: "inactivo" },
  { id: 8, nombre: "Rutina Full Body A", tipo: "rutina", descripcion: "Rutina completa tren superior + inferior", estado: "activo" },
  { id: 9, nombre: "Rutina Push Pull", tipo: "rutina", descripcion: "División push/pull/piernas", estado: "activo" },
  { id: 10, nombre: "Rutina Principiante", tipo: "rutina", descripcion: "Rutina de adaptación para nuevos", estado: "activo" },
]

export const MOCK_REPORTS: AdminReportRow[] = [
  { id: 1, titulo: "Asistencia Semanal - Sem 28", tipo: "asistencia", fecha: "2026-07-14", valor: 82, estado: "completado" },
  { id: 2, titulo: "Reservas Mensuales - Julio", tipo: "reservas", fecha: "2026-07-01", valor: 48, estado: "completado" },
  { id: 3, titulo: "Progreso Promedio Usuarios", tipo: "progreso", fecha: "2026-07-10", valor: 65, estado: "completado" },
  { id: 4, titulo: "Planes Nutricionales Activos", tipo: "nutricion", fecha: "2026-07-15", valor: 7, estado: "completado" },
  { id: 5, titulo: "Asistencia Semanal - Sem 29", tipo: "asistencia", fecha: "2026-07-21", valor: 0, estado: "pendiente" },
  { id: 6, titulo: "Reporte Anual 2026", tipo: "reservas", fecha: "2026-12-31", valor: 0, estado: "pendiente" },
]
