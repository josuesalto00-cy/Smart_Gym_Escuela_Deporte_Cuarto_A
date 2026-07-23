import { clinicaAPI } from "./api"
import type { Expediente, MedicionCorporal } from "../types/progress"

export interface TrazabilidadCreate {
  traProId: number
  expId: number
  traFechaMedicion: string
  traPeso: number
  traEstatura: number
  traPerimetroAbdominal: number
  traPerimetroCadera: number
  traPorcentajeGrasa: number
  traPorcentajeMusculo: number
  traPresionSistolica: number
  traPresionDiastolica: number
  traFrecuenciaCardiaca: number
  traSaturacionOxigeno: number
}

export interface ExpedienteCreate {
  perId: number
  expAptoEntrenar: boolean
  expObservaciones: string
  expProximaRevision: string
}

export interface ExpedienteUpdate {
  expId: number
  perId: number
  expAptoEntrenar: boolean
  expEstadoBorrar: boolean
  expFechaActualizacion: string
  expFechaApertura: string
  expObservaciones: string
  expProximaRevision: string
}

export interface HistorialCreate {
  expId: number
  hisTipo: string
  hisEstado: string
  hisZona: string
  hisFechaInicio: string
  hisFechaFin: string | null
  hisDescripcion: string
  hisRegistradoPor: number
  hisFechaRegistro: string
  hisEstadoBorrar: boolean
}

export interface HistorialUpdate extends HistorialCreate {
  hisId: number
}

export interface AlertaCreate {
  expId: number
  aleOrigen: string
  aleProId: number
  aleTipo: string
  aleReporteSesion: number
  aleFrecuenciaCardiacaEjercicio: number
  aleVolumenSemanal: number
  aleReferenciaId: string | null
}

export interface AlertaUpdate extends AlertaCreate {
  aleId: number
  aleAtendida: boolean
  aleFecha: string
}

export const clinicaService = {
  getExpedienteByPersona: (perId: number) =>
    clinicaAPI.get<Expediente>(`/expediente/buscarPorPersona/${perId}`),

  createExpediente: (data: ExpedienteCreate) =>
    clinicaAPI.post<Expediente>("/expediente/crear", data),

  updateExpediente: (data: ExpedienteUpdate) =>
    clinicaAPI.put<Expediente>("/expediente/actualizar", data),

  getTrazabilidadByExpediente: (expId: number) =>
    clinicaAPI.get<MedicionCorporal[]>(`/trazabilidad/buscarPorExpediente/${expId}`),

  createTrazabilidad: (data: TrazabilidadCreate) =>
    clinicaAPI.post<MedicionCorporal>("/trazabilidad/crear", data),

  getHistorialByExpediente: (expId: number) =>
    clinicaAPI.get(`/historial/buscarPorExpediente/${expId}`),

  createHistorial: (data: HistorialCreate) =>
    clinicaAPI.post("/historial/crear", data),

  updateHistorial: (data: HistorialUpdate) =>
    clinicaAPI.put("/historial/actualizar", data),

  getAlertasByExpediente: (expId: number) =>
    clinicaAPI.get(`/alertas/buscarPorExpediente/${expId}`),

  createAlerta: (data: AlertaCreate) =>
    clinicaAPI.post("/alertas/crear", data),

  updateAlerta: (data: AlertaUpdate) =>
    clinicaAPI.put("/alertas/actualizar", data),
}
