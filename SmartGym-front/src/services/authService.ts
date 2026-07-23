import { usuariosAPI } from "./api"

export interface LoginRequest {
  correo: string
  contrasena: string
}

export interface LoginResponse {
  id: number
  correo: string
  roles: string[]
  token: string
  tipoToken: string
  mensaje: string
}

export interface ValidateTokenResponse {
  valido: boolean
  id: number
  correo: string
  nickName: string
  imagen: string
  estado: boolean
  roles: string[]
  mensaje: string
}

export interface RegisterRequest {
  correo: string
  nickName: string
  contrasena: string
  rolId: number
}

export interface RegisterResponse {
  id: number
  correo: string
  estado: boolean
  intentosFallidos: number
  fechaCreacion: string
  fechaActualizacion: string | null
  mensaje: string
}

export interface UpdatePerfilRequest {
  correo: string
  nickName: string
  imagen?: string
  contrasena?: string
}

export interface UpdatePerfilResponse {
  id: number
  correo: string
  nickName: string
  imagen: string
  estado: boolean
  intentosFallidos: number
  fechaCreacion: string
  fechaActualizacion: string | null
  mensaje: string
}

export const authService = {
  login: (correo: string, contrasena: string) =>
    usuariosAPI.post<LoginResponse>("/login", { correo, contrasena }),

  register: (correo: string, nickName: string, contrasena: string, rolId: number = 2) =>
    usuariosAPI.post<RegisterResponse>("/registrar", { correo, nickName, contrasena, rolId }),

  validateToken: () =>
    usuariosAPI.get<ValidateTokenResponse>("/validar-token"),

  updatePerfil: (data: UpdatePerfilRequest) =>
    usuariosAPI.put<UpdatePerfilResponse>("/perfil", data),
}
