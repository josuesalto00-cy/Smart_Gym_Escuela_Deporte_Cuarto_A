import { personaAPI } from "./api"
import type { EntrenadorResponse, ProfesionalMedicoResponse } from "../types/reservation"
import type { Entrenador } from "../types/training"

export interface PersonaResponse {
  perId: number
  perCedula: string
  usuId: number
  perNombres: string
  perApellidos: string
  perFechaNacimiento: string
  perGenero: string
  perTelefono: string
  perDireccion: string
}

export interface CreatePersonaRequest {
  usuId: number
  perCedula: string
  perNombres: string
  perApellidos: string
  perFechaNacimiento: string
  perGenero: string
  perTelefono: string
  perDireccion: string
}

export interface CreateClienteRequest {
  perId: number
  perPeso: number
  perAltura: number
  perEnfermedades: string
  perLesiones: string
  perObjetivo: string
  perFreDeportiva: string
  perHabitos: string
}

export interface ConsentimientoResponse {
  conId: number
  conVersionDocumento: string
  conDetalles: string
}

export interface ClienteResponse {
  perId: number
  perPeso: number
  perAltura: number
  perEnfermedades: string
  perLesiones: string
  perObjetivo: string
  perFreDeportiva: string
  perHabitos: string
}

export interface AceptarConsentimientoRequest {
  perId: number
  conId: number
}

export interface ProfesionalResponse {
  medUsuId: number
  perId: number
  medNumeroLicencia: string
  medEspecialidad: string
}

export const personaService = {
  getPersonaByUsuarioId: (usuId: number) =>
    personaAPI.get<PersonaResponse>(`/usuario/${usuId}`),

  getProfesionalByPerId: (perId: number) =>
    personaAPI.get<ProfesionalResponse>(`/profesionales/${perId}`),

  createPersona: (data: CreatePersonaRequest) =>
    personaAPI.post<PersonaResponse>("/registrar", data),

  getClienteByPersonaId: (perId: number) =>
    personaAPI.get<ClienteResponse>(`/clientes/persona/${perId}`),

  createCliente: (data: CreateClienteRequest) =>
    personaAPI.post("/clientes", data),

  getConsentimiento: () =>
    personaAPI.get<ConsentimientoResponse>("/consentimientos/ultimo"),

  aceptarConsentimiento: (data: AceptarConsentimientoRequest) =>
    personaAPI.post("/persona-consentimientos/aceptar", data),

  getEntrenadoresByEspecialidad: (especialidad: string) =>
    personaAPI.get<EntrenadorResponse[]>(`/entrenadores/especialidad/${especialidad}`),

  getProfesionalesByEspecialidad: (especialidad: string) =>
    personaAPI.get<ProfesionalMedicoResponse[]>(`/profesionales/especialidad/${especialidad}`),

  getPersonaById: (perId: number) =>
    personaAPI.get<PersonaResponse>(`/${perId}`),

  getEntrenadores: () =>
    personaAPI.get<Entrenador[]>("/entrenadores"),
}
