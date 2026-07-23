import { reservaAPI } from "./api"
import type { LugarResponse, ReservaProfesionalRequest, ReservaProfesionalResponse, ReservaProfesionalGetResponse, ReservaLugarRequest, ReservaLugarResponse, ReservaLugarGetResponse } from "../types/reservation"

export interface CreateLugarRequest {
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

export const reservaService = {
  getLugares: () => reservaAPI.get<LugarResponse[]>("/lugares"),
  getLugarById: (id: number) => reservaAPI.get<LugarResponse>(`/lugares/${id}`),
  createLugar: (data: CreateLugarRequest) => reservaAPI.post<LugarResponse>("/lugares", data),
  updateLugar: (id: number, data: Partial<CreateLugarRequest>) => reservaAPI.put<LugarResponse>(`/lugares/${id}`, data),
  deleteLugar: (id: number) => reservaAPI.delete(`/lugares/${id}`),
  getReservasProfesional: (usuId: number) => reservaAPI.get<ReservaProfesionalGetResponse[]>(`/profesional/usuario/${usuId}`),
  createReservaProfesional: (data: ReservaProfesionalRequest) =>
    reservaAPI.post<ReservaProfesionalResponse>("/profesional", data),
  createReservaLugar: (data: ReservaLugarRequest) =>
    reservaAPI.post<ReservaLugarResponse>("/lugar", data),
  getReservasLugar: () => reservaAPI.get<ReservaLugarGetResponse[]>("/lugar"),
}
