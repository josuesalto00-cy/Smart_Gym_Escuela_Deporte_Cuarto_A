export interface HistorialRecord {
  id: string
  expediente: string
  tipo: string
  estado: string
  zonaAfectada: string
  fechaInicio: string
  fechaFin: string
  descripcion: string
}

export interface AlertaRecord {
  id: string
  expediente: string
  profesional: string
  origen: string
  tipo: string
  fecha: string
  reporte: string
  frecuenciaCardiaca: string
  volumenSemanal: string
  estado: string
  referenciaRegistro: string
}

export interface ExpedienteRecord {
  id: string
  persona: string
  fechaApertura: string
  estado: string
  aptoEntrenar: boolean
  proximaRevision: string
  observaciones: string
}

export const MOCK_HISTORIAL: HistorialRecord[] = [
  {
    id: "HIST-001",
    expediente: "EXP-0001",
    tipo: "Lesión muscular",
    estado: "En tratamiento",
    zonaAfectada: "Pierna derecha",
    fechaInicio: "12/05/2026",
    fechaFin: "20/06/2026",
    descripcion: "Desgarro de isquiotibiales durante sesión de entrenamiento de fuerza. Se requiere reposo parcial y fisioterapia durante 5 semanas.",
  },
  {
    id: "HIST-002",
    expediente: "EXP-0002",
    tipo: "Condición preexistente",
    estado: "Activo",
    zonaAfectada: "Espalda baja",
    fechaInicio: "03/01/2026",
    fechaFin: "",
    descripcion: "Lumbalgia crónica diagnosticada previamente. Se recomienda evitar cargas axiales pesadas y realizar ejercicios de fortalecimiento del core.",
  },
  {
    id: "HIST-003",
    expediente: "EXP-0003",
    tipo: "Postoperatorio",
    estado: "Resuelto",
    zonaAfectada: "Rodilla izquierda",
    fechaInicio: "10/02/2026",
    fechaFin: "15/04/2026",
    descripcion: "Recuperación post artroscopia de menisco. Paciente evolucionó satisfactoriamente, retomó actividades normales sin limitaciones.",
  },
  {
    id: "HIST-004",
    expediente: "EXP-0004",
    tipo: "Lesión articular",
    estado: "En tratamiento",
    zonaAfectada: "Hombro derecho",
    fechaInicio: "28/06/2026",
    fechaFin: "",
    descripcion: "Tendinitis del supraespinoso por sobrecarga. Se indica terapia con ondas de choque y programa de fortalecimiento progresivo.",
  },
  {
    id: "HIST-005",
    expediente: "EXP-0005",
    tipo: "Enfermedad",
    estado: "Activo",
    zonaAfectada: "Tobillo izquierdo",
    fechaInicio: "05/03/2026",
    fechaFin: "",
    descripcion: "Artritis reactiva leve. Se maneja con medicación y seguimiento periódico. Se ajusta la carga de entrenamiento según síntomas.",
  },
  {
    id: "HIST-006",
    expediente: "EXP-0001",
    tipo: "Seguimiento",
    estado: "Activo",
    zonaAfectada: "Rodilla derecha",
    fechaInicio: "01/06/2026",
    fechaFin: "",
    descripcion: "Control periódico de evolución de condición articular. Sin novedades, paciente asintomático en zona evaluada.",
  },
  {
    id: "HIST-007",
    expediente: "EXP-0006",
    tipo: "Lesión muscular",
    estado: "En tratamiento",
    zonaAfectada: "Cuello",
    fechaInicio: "14/07/2026",
    fechaFin: "",
    descripcion: "Contractura cervical por tensión muscular. Se indica masaje terapéutico, estiramientos y corrección postural durante el entrenamiento.",
  },
  {
    id: "HIST-008",
    expediente: "EXP-0003",
    tipo: "Seguimiento",
    estado: "Resuelto",
    zonaAfectada: "Rodilla izquierda",
    fechaInicio: "20/04/2026",
    fechaFin: "10/06/2026",
    descripcion: "Seguimiento post operatorio de artroscopia. Evolución completa, paciente sin dolor ni limitaciones funcionales.",
  },
]

export const MOCK_ALERTAS: AlertaRecord[] = [
  {
    id: "ALR-001",
    expediente: "EXP-0001",
    profesional: "Dr. Roberto Díaz",
    origen: "Sistema Automático",
    tipo: "Frecuencia cardíaca",
    fecha: "15/07/2026",
    reporte: "8",
    frecuenciaCardiaca: "178",
    volumenSemanal: "85",
    estado: "Pendiente",
    referenciaRegistro: "REG-2026-0042",
  },
  {
    id: "ALR-002",
    expediente: "EXP-0002",
    profesional: "Dra. Laura Sánchez",
    origen: "Profesional",
    tipo: "Volumen de entrenamiento",
    fecha: "12/07/2026",
    reporte: "6",
    frecuenciaCardiaca: "142",
    volumenSemanal: "95",
    estado: "Revisada",
    referenciaRegistro: "REG-2026-0038",
  },
  {
    id: "ALR-003",
    expediente: "EXP-0003",
    profesional: "Dr. Pedro Ramírez",
    origen: "Auto-reporte",
    tipo: "Riesgo de lesión",
    fecha: "10/07/2026",
    reporte: "5",
    frecuenciaCardiaca: "135",
    volumenSemanal: "70",
    estado: "Resuelta",
    referenciaRegistro: "REG-2026-0035",
  },
  {
    id: "ALR-004",
    expediente: "EXP-0004",
    profesional: "Dra. Carmen Ortiz",
    origen: "Sistema Automático",
    tipo: "Fatiga excesiva",
    fecha: "14/07/2026",
    reporte: "9",
    frecuenciaCardiaca: "165",
    volumenSemanal: "90",
    estado: "Escalada",
    referenciaRegistro: "REG-2026-0041",
  },
  {
    id: "ALR-005",
    expediente: "EXP-0005",
    profesional: "Dr. Roberto Díaz",
    origen: "Profesional",
    tipo: "Hidratación",
    fecha: "11/07/2026",
    reporte: "4",
    frecuenciaCardiaca: "128",
    volumenSemanal: "60",
    estado: "Pendiente",
    referenciaRegistro: "REG-2026-0036",
  },
  {
    id: "ALR-006",
    expediente: "EXP-0001",
    profesional: "Dra. Laura Sánchez",
    origen: "Sistema Automático",
    tipo: "Frecuencia cardíaca",
    fecha: "08/07/2026",
    reporte: "7",
    frecuenciaCardiaca: "182",
    volumenSemanal: "80",
    estado: "Revisada",
    referenciaRegistro: "REG-2026-0033",
  },
  {
    id: "ALR-007",
    expediente: "EXP-0006",
    profesional: "Dr. Pedro Ramírez",
    origen: "Auto-reporte",
    tipo: "Fatiga excesiva",
    fecha: "16/07/2026",
    reporte: "8",
    frecuenciaCardiaca: "155",
    volumenSemanal: "75",
    estado: "Pendiente",
    referenciaRegistro: "REG-2026-0043",
  },
]

export const MOCK_EXPEDIENTES: ExpedienteRecord[] = [
  {
    id: "EXP-0001",
    persona: "Juan Pérez",
    fechaApertura: "15/01/2026",
    estado: "Abierto",
    aptoEntrenar: true,
    proximaRevision: "15/08/2026",
    observaciones: "Paciente en buen estado general. Se recomienda control periódico de frecuencia cardíaca y monitoreo de carga de entrenamiento.",
  },
  {
    id: "EXP-0002",
    persona: "María García",
    fechaApertura: "03/02/2026",
    estado: "En seguimiento",
    aptoEntrenar: false,
    proximaRevision: "01/08/2026",
    observaciones: "Paciente con condición preexistente en espalda baja. Se restringe carga axial. Pendiente resultado de resonancia magnética.",
  },
  {
    id: "EXP-0003",
    persona: "Carlos López",
    fechaApertura: "10/01/2026",
    estado: "Cerrado",
    aptoEntrenar: true,
    proximaRevision: "",
    observaciones: "Expediente cerrado tras recuperación completa de artroscopia de menisco. Paciente retomó todas las actividades sin restricciones.",
  },
  {
    id: "EXP-0004",
    persona: "Ana Martínez",
    fechaApertura: "20/03/2026",
    estado: "Abierto",
    aptoEntrenar: true,
    proximaRevision: "10/09/2026",
    observaciones: "Atleta de alto rendimiento. Se realizan controles mensuales de rendimiento y prevención de lesiones.",
  },
  {
    id: "EXP-0005",
    persona: "Pedro Sánchez",
    fechaApertura: "05/02/2026",
    estado: "En seguimiento",
    aptoEntrenar: false,
    proximaRevision: "25/07/2026",
    observaciones: "Paciente con artritis reactiva. Se ajusta volumen de entrenamiento según sintomatología. Próxima revisión con reumatólogo.",
  },
  {
    id: "EXP-0006",
    persona: "Laura Torres",
    fechaApertura: "01/04/2026",
    estado: "Abierto",
    aptoEntrenar: true,
    proximaRevision: "05/08/2026",
    observaciones: "Paciente joven sin antecedentes relevantes. Ingreso para programa de acondicionamiento físico general.",
  },
]
