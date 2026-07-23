export interface MockLugar {
  id: number
  nombre: string
  descripcion: string
  capacidad: number
  estado: "disponible" | "completo" | "mantenimiento"
  horario: string
  cuposDisponibles: number
  imagenUrl?: string
}

export interface MockEjercicio {
  id: number
  nombre: string
  descripcion: string
  grupoMuscular: string
  tipo: string
  equipo: string
  imagenUrl?: string
}

export interface MockPlanEntreno {
  id: number
  objetivo: string
  nivel: string
  duracion: string
  estado: string
  origen: string
  persona: string
}

export interface MockPlanNutricion {
  id: number
  personaId: number
  objetivo: string
  fechaInicio: string
  fechaFin: string
  estado: string
  origen: string
  nutricionistaId: number
}

export interface MockPlanComida {
  id: number
  planAlimentacionId: number
  comidaId: number
  diaSemana: string
  horario: string
  cantidadPorPorcion: number
  unidadMedida: string
}

export interface MockComida {
  id: number
  nombre: string
  descripcion: string
  calorias: number
  proteinas: number
  carbohidratos: number
  grasas: number
  imagenUrl?: string
}

export const MOCK_COMIDAS: MockComida[] = [
  { id: 1, nombre: "Pechuga de Pollo", descripcion: "Pechuga de pollo a la plancha", calorias: 165, proteinas: 31, carbohidratos: 0, grasas: 3.6, imagenUrl: "https://images.pexels.com/photos/1059906/pexels-photo-1059906.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 2, nombre: "Arroz Integral", descripcion: "Arroz integral cocido", calorias: 123, proteinas: 2.7, carbohidratos: 25.6, grasas: 1, imagenUrl: "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 3, nombre: "Brócoli", descripcion: "Brócoli al vapor", calorias: 34, proteinas: 2.8, carbohidratos: 7, grasas: 0.4 },
  { id: 4, nombre: "Huevos", descripcion: "Huevos cocidos", calorias: 155, proteinas: 13, carbohidratos: 1.1, grasas: 11, imagenUrl: "https://images.pexels.com/photos/6294356/pexels-photo-6294356.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 5, nombre: "Avena", descripcion: "Avena en hojuelas cocida", calorias: 68, proteinas: 2.4, carbohidratos: 12, grasas: 1.4 },
  { id: 6, nombre: "Plátano", descripcion: "Plátano maduro", calorias: 89, proteinas: 1.1, carbohidratos: 23, grasas: 0.3, imagenUrl: "https://images.pexels.com/photos/461060/pexels-photo-461060.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 7, nombre: "Atún", descripcion: "Atún en agua", calorias: 116, proteinas: 26, carbohidratos: 0, grasas: 0.8 },
  { id: 8, nombre: "Batata", descripcion: "Batata asada", calorias: 86, proteinas: 1.6, carbohidratos: 20, grasas: 0.1 },
]

export const MOCK_LUGARES: MockLugar[] = [
  { id: 1, nombre: "Sala de Pesas", descripcion: "Área libre con barras, mancuernas y máquinas de última generación para entrenamiento de fuerza", capacidad: 30, estado: "disponible", horario: "06:00 - 22:00", cuposDisponibles: 12, imagenUrl: "https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 2, nombre: "Sala CrossFit", descripcion: "Espacio funcional con rigs, cajones y accesorios para entrenamiento de alta intensidad", capacidad: 20, estado: "disponible", horario: "07:00 - 21:00", cuposDisponibles: 5, imagenUrl: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 3, nombre: "Sala de Yoga", descripcion: "Ambiente tranquilo y climatizado con esterillas, bloques y correas incluidos", capacidad: 15, estado: "disponible", horario: "08:00 - 20:00", cuposDisponibles: 8, imagenUrl: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 4, nombre: "Sala de Spinning", descripcion: "15 bicicletas estáticas de alto rendimiento con sistema de sonido y luces", capacidad: 15, estado: "mantenimiento", horario: "07:00 - 19:00", cuposDisponibles: 0, imagenUrl: "https://images.pexels.com/photos/3401103/pexels-photo-3401103.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 5, nombre: "Piscina", descripcion: "Piscina olímpica climatizada con 6 carriles para natación y aeróbicos acuáticos", capacidad: 25, estado: "disponible", horario: "06:00 - 21:00", cuposDisponibles: 18, imagenUrl: "https://images.pexels.com/photos/261181/pexels-photo-261181.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 6, nombre: "Cancha de Pádel", descripcion: "2 canchas de pádel techadas con iluminación profesional y equipamiento completo", capacidad: 8, estado: "disponible", horario: "08:00 - 22:00", cuposDisponibles: 4, imagenUrl: "https://images.pexels.com/photos/5908346/pexels-photo-5908346.jpeg?auto=compress&cs=tinysrgb&w=600" },
]

export const MOCK_EJERCICIOS: MockEjercicio[] = [
  { id: 1, nombre: "Press de Banca", descripcion: "Ejercicio compuesto para pecho con barra", grupoMuscular: "PECHO", tipo: "FUERZA", equipo: "Barra y banca" },
  { id: 2, nombre: "Sentadilla", descripcion: "Ejercicio compuesto para piernas con barra", grupoMuscular: "PIERNAS", tipo: "FUERZA", equipo: "Barra y rack" },
  { id: 3, nombre: "Dominadas", descripcion: "Ejercicio de espalda con peso corporal", grupoMuscular: "ESPALDA", tipo: "FUERZA", equipo: "Barra de dominadas" },
  { id: 4, nombre: "Press Militar", descripcion: "Press de hombros con mancuernas", grupoMuscular: "HOMBROS", tipo: "FUERZA", equipo: "Mancuernas" },
  { id: 5, nombre: "Curl de Bíceps", descripcion: "Aislamiento de bíceps con barra EZ", grupoMuscular: "BRAZOS", tipo: "FUERZA", equipo: "Barra EZ" },
  { id: 6, nombre: "Plancha Abdominal", descripcion: "Ejercicio isométrico de core", grupoMuscular: "ABDOMEN", tipo: "FUERZA", equipo: "Ninguno" },
  { id: 7, nombre: "Hip Thrust", descripcion: "Extensión de cadera para glúteos", grupoMuscular: "GLUTEOS", tipo: "FUERZA", equipo: "Banca y barra" },
  { id: 8, nombre: "Burpees", descripcion: "Ejercicio cardiovascular de cuerpo completo", grupoMuscular: "FULL_BODY", tipo: "CARDIO", equipo: "Ninguno" },
  { id: 9, nombre: "Remo con Barra", descripcion: "Jalón para espalda con barra", grupoMuscular: "ESPALDA", tipo: "FUERZA", equipo: "Barra" },
  { id: 10, nombre: "Saltos de Cuerda", descripcion: "Cardio de alta intensidad", grupoMuscular: "CARDIO", tipo: "CARDIO", equipo: "Cuerda" },
]

export const MOCK_PLANES_ENTRENO: MockPlanEntreno[] = [
  { id: 1, objetivo: "Ganancia muscular", nivel: "INTERMEDIO", duracion: "8 semanas", estado: "ACTIVO", origen: "profesional", persona: "María García" },
  { id: 2, objetivo: "Pérdida de peso", nivel: "PRINCIPIANTE", duracion: "12 semanas", estado: "ACTIVO", origen: "ia", persona: "Pedro Sánchez" },
  { id: 3, objetivo: "Resistencia", nivel: "AVANZADO", duracion: "6 semanas", estado: "PENDIENTE", origen: "profesional", persona: "Carlos Martínez" },
  { id: 4, objetivo: "Rehabilitación", nivel: "PRINCIPIANTE", duracion: "10 semanas", estado: "ACTIVO", origen: "profesional", persona: "Laura López" },
  { id: 5, objetivo: "Fuerza máxima", nivel: "AVANZADO", duracion: "8 semanas", estado: "FINALIZADO", origen: "ia", persona: "José Rodríguez" },
]

export const MOCK_PLANES_NUTRICION: MockPlanNutricion[] = [
  { id: 1, personaId: 1, objetivo: "Ganancia muscular", fechaInicio: "2026-07-01", fechaFin: "2026-09-30", estado: "ACTIVO", origen: "PROFESIONAL", nutricionistaId: 2 },
  { id: 2, personaId: 2, objetivo: "Pérdida de peso", fechaInicio: "2026-07-15", fechaFin: "2026-10-15", estado: "ACTIVO", origen: "IA", nutricionistaId: 3 },
  { id: 3, personaId: 3, objetivo: "Mantenimiento", fechaInicio: "2026-06-01", fechaFin: "2026-08-31", estado: "ACTIVO", origen: "MIXTO", nutricionistaId: 2 },
  { id: 4, personaId: 4, objetivo: "Volumen limpio", fechaInicio: "2026-05-01", fechaFin: "2026-07-31", estado: "FINALIZADO", origen: "PROFESIONAL", nutricionistaId: 3 },
]

export const MOCK_PLANES_COMIDA: MockPlanComida[] = [
  { id: 1, planAlimentacionId: 1, comidaId: 1, diaSemana: "LUNES", horario: "12:00:00", cantidadPorPorcion: 200, unidadMedida: "GRAMOS" },
  { id: 2, planAlimentacionId: 1, comidaId: 2, diaSemana: "LUNES", horario: "12:00:00", cantidadPorPorcion: 150, unidadMedida: "GRAMOS" },
  { id: 3, planAlimentacionId: 1, comidaId: 4, diaSemana: "MARTES", horario: "08:00:00", cantidadPorPorcion: 3, unidadMedida: "UNIDAD" },
  { id: 4, planAlimentacionId: 2, comidaId: 5, diaSemana: "LUNES", horario: "07:00:00", cantidadPorPorcion: 1, unidadMedida: "TAZA" },
  { id: 5, planAlimentacionId: 2, comidaId: 6, diaSemana: "LUNES", horario: "07:00:00", cantidadPorPorcion: 1, unidadMedida: "UNIDAD" },
]
