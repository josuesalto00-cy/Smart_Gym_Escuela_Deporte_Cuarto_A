import { usuariosAPI } from "./api"

export interface UsuarioResponse {
  id: number
  correo: string
  nickName: string
  imagen: string | null
  estado: boolean
  fechaCreacion: string
  fechaActualizacion: string
  intentosFallidos: number
  roles: string[]
  mensaje: string
}

export interface CreateUsuarioRequest {
  correo: string
  nickName: string
  contrasena?: string
  imagen?: string
  rolId: number
}

export interface UpdateUsuarioRequest {
  correo?: string
  nickName?: string
  contrasena?: string
  imagen?: string
}

export interface RolResponse {
  rol_id: number
  rol_nombre: string
}

export const usuariosService = {
  getUsuarios: (params?: {
    buscar?: string
    rol?: string
    estado?: boolean
  }) => usuariosAPI.get<UsuarioResponse[]>("", { params }),

  getUsuarioById: (id: number) =>
    usuariosAPI.get<UsuarioResponse>(`/buscar/${id}`),

  createUsuario: (data: CreateUsuarioRequest) =>
    usuariosAPI.post<UsuarioResponse>("/registrar", data),

  updateUsuario: (id: number, data: UpdateUsuarioRequest) =>
    usuariosAPI.put<UsuarioResponse>(`/${id}`, data),

  deleteUsuario: (id: number) =>
    usuariosAPI.delete(`/${id}`),

  updateRoles: (usuarioId: number, rolesIds: number[]) =>
    usuariosAPI.put("/rol", { usuarioId, rolesIds }),

  getRoles: () =>
    usuariosAPI.get<RolResponse[]>("/roles"),
}
