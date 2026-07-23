export interface Expediente {
  expId: number
  expAptoEntrenar: boolean
  expEstadoBorrar: boolean
  expFechaActualizacion: string
  expFechaApertura: string
  expObservaciones: string
  expProximaRevision: string
  perId: number
}

export interface MedicionCorporal {
  expId: number
  traId: number
  traProId: number
  traPeso: number
  traEstatura: number
  traImc: number
  traPorcentajeGrasa: number
  traPorcentajeMusculo: number
  traFrecuenciaCardiaca: number
  traPerimetroAbdominal: number
  traPerimetroCadera: number
  traPresionSistolica: number
  traPresionDiastolica: number
  traSaturacionOxigeno: number
  traFechaMedicion: string
  traEstadoBorrar: boolean
}
