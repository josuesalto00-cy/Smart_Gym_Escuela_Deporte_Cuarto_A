import { usuariosAPI } from "./api"
import { usuariosService } from "./usuariosService"
import { personaService } from "./personaService"

export interface Asistencia {
  id: number
  perId: number
  fecha: string
  horaIngreso: string | null
  horaSalida: string | null
  estado: boolean
}

export interface PersonaBasica {
  perId: number
  perNombres: string
  perApellidos: string
}

export const asistenciaService = {
  registrarEntrada: (perId: number) =>
    usuariosAPI.post<Asistencia>(`/asistencia/entrada/${perId}`),

  registrarSalida: (perId: number) =>
    usuariosAPI.post<Asistencia>(`/asistencia/salida/${perId}`),

  obtenerAsistenciasPersona: (perId: number) =>
    usuariosAPI.get<Asistencia[]>(`/asistencia/persona/${perId}`),

  obtenerAsistenciasActivas: () =>
    usuariosAPI.get<Asistencia[]>("/asistencia/activas"),

  obtenerTodasLasAsistencias: () =>
    usuariosAPI.get<Asistencia[]>("/asistencia/todas"),

  getPersonas: async (): Promise<{ data: PersonaBasica[] }> => {
    const { data: usuarios } = await usuariosService.getUsuarios()
    const personas: PersonaBasica[] = []
    await Promise.all(
      usuarios.map(async (u) => {
        try {
          const { data } = await personaService.getPersonaByUsuarioId(u.id)
          personas.push({ perId: data.perId, perNombres: data.perNombres, perApellidos: data.perApellidos })
        } catch {
          // usuario sin persona registrada
        }
      })
    )
    return { data: personas }
  },
}
