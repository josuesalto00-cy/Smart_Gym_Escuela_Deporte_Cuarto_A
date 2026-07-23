import { usuariosAPI } from "./api"
import { usuariosService } from "./usuariosService"
import { reservaService } from "./reservaService"
import { entrenamientoService } from "./entrenamientoService"
import { nutricionService } from "./nutricionService"
import { asistenciaService } from "./asistenciaService"
import type { AdminUser, AdminRole, AdminStats, AdminReportRow, AdminReportDashboard } from "../features/admin/types/admin.types"
import { ROLE_LABELS } from "../features/admin/types/admin.types"
import type { LugarResponse } from "../types/reservation"
import type { Ejercicio } from "../types/training"
import type { PlanEntrenamiento } from "../types/training"
import type { PlanAlimentacionAPI, ComidaAPI, CreatePlanAlimentacionRequest } from "./nutricionService"
import {
  MOCK_LUGARES,
  MOCK_EJERCICIOS,
  MOCK_PLANES_ENTRENO,
  MOCK_PLANES_NUTRICION,
  MOCK_COMIDAS,
  MOCK_PLANES_COMIDA,
  type MockLugar,
  type MockEjercicio,
  type MockPlanEntreno,
  type MockPlanNutricion,
  type MockComida,
  type MockPlanComida,
} from "../features/admin/mock/add.mock"
import { MOCK_REPORTS } from "../features/admin/mock/admin.mock"

const LUGAR_IMG_MAP: Record<string, string> = {
  "Sala de Pesas": "https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Sala CrossFit": "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Sala de Yoga": "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Sala de Spinning": "https://images.pexels.com/photos/3401103/pexels-photo-3401103.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Piscina": "https://images.pexels.com/photos/261181/pexels-photo-261181.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Cancha de Pádel": "https://images.pexels.com/photos/5908346/pexels-photo-5908346.jpeg?auto=compress&cs=tinysrgb&w=600",
}

function stripSeconds(t: string) {
  return t.length === 8 ? t.slice(0, 5) : t
}

function ensureSeconds(t: string) {
  return t.length === 5 ? `${t}:00` : t
}

function getWeekNumber(d: Date): number {
  const oneJan = new Date(d.getFullYear(), 0, 1)
  const days = Math.floor((d.getTime() - oneJan.getTime()) / 86400000)
  return Math.ceil((days + oneJan.getDay() + 1) / 7)
}

function getMonthName(d: Date): string {
  const meses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ]
  return meses[d.getMonth()]
}

function mapLugarToMock(r: LugarResponse): MockLugar {
  return {
    id: r.lug_id,
    nombre: r.lug_nombre,
    descripcion: r.lug_descripcion,
    capacidad: r.lug_capacidad,
    estado: r.lug_estado ? "disponible" : "mantenimiento",
    horario: `${stripSeconds(r.lug_hora_inicio)} - ${stripSeconds(r.lug_hora_fin)}`,
    cuposDisponibles: r.lug_cupos_disponibles,
    imagenUrl: r.lug_imagen_url || LUGAR_IMG_MAP[r.lug_nombre],
  }
}

function mapLugarToBackend(m: Partial<MockLugar>) {
  return {
    lug_nombre: m.nombre || "",
    lug_descripcion: m.descripcion || "",
    lug_capacidad: m.capacidad || 0,
    lug_estado: m.estado === "disponible",
    lug_dia_disponibles: "2026-07-20",
    lug_hora_inicio: ensureSeconds(m.horario?.split(" - ")[0] || "06:00"),
    lug_hora_fin: ensureSeconds(m.horario?.split(" - ")[1] || "22:00"),
    lug_cupos_disponibles: m.cuposDisponibles || m.capacidad || 0,
    lug_imagen_url: m.imagenUrl || "",
  }
}

function mapGrupoMuscularToFrontend(grupo: string): string {
  const map: Record<string, string> = {
    Pecho: "PECHO", Espalda: "ESPALDA", Piernas: "PIERNAS",
    Hombros: "HOMBROS", Brazos: "BRAZOS", Bíceps: "BRAZOS",
    Tríceps: "BRAZOS", Abdomen: "ABDOMEN", Glúteos: "GLUTEOS",
    "Full Body": "FULL_BODY", Cardio: "CARDIO",
  }
  return map[grupo] || grupo || "FULL_BODY"
}

function mapEjercicioToMock(e: any): MockEjercicio {
  return {
    id: e.id ?? 0,
    nombre: e.nombre ?? "Sin nombre",
    descripcion: e.descripcion ?? "",
    grupoMuscular: mapGrupoMuscularToFrontend(e.grupoMuscular ?? ""),
    tipo: e.tipo ?? "PESO_LIBRE",
    equipo: e.equipo ?? "",
    imagenUrl: e.imagen || undefined,
  }
}

function mapGrupoMuscularToBackend(grupo: string): string {
  const map: Record<string, string> = {
    PECHO: "Pecho", ESPALDA: "Espalda", PIERNAS: "Piernas",
    HOMBROS: "Hombros", BRAZOS: "Brazos", ABDOMEN: "Abdomen",
    GLUTEOS: "Glúteos", FULL_BODY: "Full Body", CARDIO: "Cardio",
  }
  return map[grupo] || grupo
}

function mapPlanToMock(p: PlanEntrenamiento): MockPlanEntreno {
  return {
    id: p.pla_id,
    objetivo: p.pla_objetivo,
    nivel: p.pla_nivel,
    duracion: `${p.pla_duracion} ${p.pla_unidad_duracion}`,
    estado: p.pla_estado,
    origen: p.pla_origen,
    persona: `Persona #${p.per_id}`,
  }
}

function mapPlanNutToMock(p: PlanAlimentacionAPI): MockPlanNutricion {
  return {
    id: p.id,
    personaId: p.personaId,
    objetivo: p.objetivo,
    fechaInicio: p.fechaInicio,
    fechaFin: p.fechaFin,
    estado: p.estado,
    origen: p.origen,
    nutricionistaId: p.nutricionistaId,
  }
}

function mapComidaToMock(c: ComidaAPI): MockComida {
  return {
    id: c.id,
    nombre: c.nombre,
    descripcion: c.descripcion,
    calorias: c.calorias,
    proteinas: c.proteinas,
    carbohidratos: c.carbohidratos,
    grasas: c.grasas,
    imagenUrl: c.imagen || undefined,
  }
}

const ROLE_MAP: Record<string, AdminRole> = {
  ADMINISTRADOR: "ADMINISTRADOR",
  USUARIO: "USUARIO",
  ENTRENADOR: "ENTRENADOR",
  MEDICO: "MEDICO",
}

const ROLE_IDS: Record<string, number> = {
  ADMINISTRADOR: 1,
  USUARIO: 2,
  ENTRENADOR: 3,
  MEDICO: 4,
}

function mapUsuarioToAdmin(u: import("./usuariosService").UsuarioResponse): AdminUser {
  return {
    id: u.id,
    correo: u.correo,
    nickName: u.nickName,
    imagen: u.imagen || "",
    roles: u.roles?.map((r) => ROLE_MAP[r] || "USUARIO") || ["USUARIO"],
    estado: u.estado ? "activo" : "inactivo",
    fechaRegistro: u.fechaCreacion?.slice(0, 10) || "",
  }
}

async function tryApi<T>(fn: () => Promise<T>, fallback: T): Promise<{ data: T; fromApi: boolean }> {
  try {
    const data = await fn()
    return { data, fromApi: true }
  } catch (e) {
    console.warn("[AdminService] API call failed, using fallback:", e)
    return { data: fallback, fromApi: false }
  }
}

export const adminService = {
  async getLugares(): Promise<{ data: MockLugar[]; fromApi: boolean }> {
    const { data, fromApi } = await tryApi(
      () => reservaService.getLugares().then((r) => r.data.map(mapLugarToMock)),
      MOCK_LUGARES
    )
    return { data, fromApi }
  },

  async createLugar(lugar: Omit<MockLugar, "id">): Promise<{ data: MockLugar; fromApi: boolean }> {
    try {
      const res = await reservaService.createLugar(mapLugarToBackend(lugar))
      return { data: mapLugarToMock(res.data), fromApi: true }
    } catch {
      return { data: { ...lugar, id: Date.now() }, fromApi: false }
    }
  },

  async updateLugar(id: number, lugar: Partial<MockLugar>): Promise<{ data: MockLugar; fromApi: boolean }> {
    try {
      const res = await reservaService.updateLugar(id, mapLugarToBackend(lugar as MockLugar))
      return { data: mapLugarToMock(res.data), fromApi: true }
    } catch {
      return { data: { ...lugar, id } as MockLugar, fromApi: false }
    }
  },

  async deleteLugar(id: number): Promise<{ fromApi: boolean }> {
    try {
      await reservaService.deleteLugar(id)
      return { fromApi: true }
    } catch {
      return { fromApi: false }
    }
  },

  async getEjercicios(): Promise<{ data: MockEjercicio[]; fromApi: boolean }> {
    const { data, fromApi } = await tryApi(
      () => entrenamientoService.getEjercicios().then((r) => r.map(mapEjercicioToMock)),
      MOCK_EJERCICIOS
    )
    return { data, fromApi }
  },

  async createEjercicio(ejercicio: Omit<MockEjercicio, "id">): Promise<{ data: MockEjercicio; fromApi: boolean }> {
    try {
      const res = await entrenamientoService.createEjercicio({
        nombre: ejercicio.nombre,
        descripcion: ejercicio.descripcion,
        grupoMuscular: mapGrupoMuscularToBackend(ejercicio.grupoMuscular),
        tipo: ejercicio.tipo,
        equipo: ejercicio.equipo,
        imagen: ejercicio.imagenUrl,
      })
      return { data: mapEjercicioToMock(res), fromApi: true }
    } catch {
      return { data: { ...ejercicio, id: Date.now() }, fromApi: false }
    }
  },

  async updateEjercicio(id: number, ejercicio: Partial<MockEjercicio>): Promise<{ data: MockEjercicio; fromApi: boolean }> {
    try {
      const res = await entrenamientoService.updateEjercicio(id, {
        id,
        nombre: ejercicio.nombre,
        descripcion: ejercicio.descripcion,
        grupoMuscular: ejercicio.grupoMuscular ? mapGrupoMuscularToBackend(ejercicio.grupoMuscular) : undefined,
        tipo: ejercicio.tipo,
        equipo: ejercicio.equipo,
        imagen: ejercicio.imagenUrl,
      })
      return { data: mapEjercicioToMock(res), fromApi: true }
    } catch {
      return { data: { ...ejercicio, id } as MockEjercicio, fromApi: false }
    }
  },

  async deleteEjercicio(id: number): Promise<{ fromApi: boolean }> {
    try {
      await entrenamientoService.deleteEjercicio(id)
      return { fromApi: true }
    } catch {
      return { fromApi: false }
    }
  },

  async getPlanesEntreno(): Promise<{ data: MockPlanEntreno[]; fromApi: boolean }> {
    const { data, fromApi } = await tryApi(
      () => entrenamientoService.getPlanes().then((r) => r.map(mapPlanToMock)),
      MOCK_PLANES_ENTRENO
    )
    return { data, fromApi }
  },

  async createPlanEntreno(plan: Omit<MockPlanEntreno, "id">): Promise<{ data: MockPlanEntreno; fromApi: boolean }> {
    try {
      const nivel = (plan.nivel || "PRINCIPIANTE") as import("../types/training").PlanNivel
      const res = await entrenamientoService.createPlan({
        per_id: 1,
        pla_origen: plan.origen as import("../types/training").PlanOrigen || "profesional",
        ent_id: 1,
        pla_objetivo: plan.objetivo,
        pla_nivel: nivel,
        pla_duracion: parseInt(plan.duracion) || 8,
        pla_unidad_duracion: "semanas",
        pla_fecha_inicio: new Date().toISOString().slice(0, 10),
        pla_fecha_fin: new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10),
        pla_estado: "PENDIENTE",
      })
      return { data: mapPlanToMock(res), fromApi: true }
    } catch {
      return { data: { ...plan, id: Date.now() }, fromApi: false }
    }
  },

  async updatePlanEntreno(id: number, plan: Partial<MockPlanEntreno>): Promise<{ data: MockPlanEntreno; fromApi: boolean }> {
    try {
      const res = await entrenamientoService.updatePlan(id, {
        pla_objetivo: plan.objetivo,
        pla_nivel: plan.nivel as import("../types/training").PlanNivel,
        pla_estado: plan.estado as import("../types/training").PlanEstado,
      })
      return { data: mapPlanToMock(res), fromApi: true }
    } catch {
      return { data: { ...plan, id } as MockPlanEntreno, fromApi: false }
    }
  },

  async deletePlanEntreno(id: number): Promise<{ fromApi: boolean }> {
    try {
      await entrenamientoService.deletePlan(id)
      return { fromApi: true }
    } catch {
      return { fromApi: false }
    }
  },

  async getPlanesNutricion(): Promise<{ data: MockPlanNutricion[]; fromApi: boolean }> {
    const { data, fromApi } = await tryApi(
      () => nutricionService.getAllPlanes().then((r) => r.data.map(mapPlanNutToMock)),
      MOCK_PLANES_NUTRICION
    )
    return { data, fromApi }
  },

  async createPlanNutricion(plan: Omit<MockPlanNutricion, "id">): Promise<{ data: MockPlanNutricion; fromApi: boolean }> {
    try {
      const res = await nutricionService.createPlan({
        personaId: plan.personaId,
        objetivo: plan.objetivo,
        fechaInicio: plan.fechaInicio,
        fechaFin: plan.fechaFin || undefined,
        origen: plan.origen as CreatePlanAlimentacionRequest["origen"],
        nutricionistaId: plan.nutricionistaId,
      })
      return { data: mapPlanNutToMock(res.data), fromApi: true }
    } catch {
      return { data: { ...plan, id: Date.now() }, fromApi: false }
    }
  },

  async updatePlanNutricion(id: number, plan: Partial<MockPlanNutricion>): Promise<{ data: MockPlanNutricion; fromApi: boolean }> {
    try {
      const res = await nutricionService.updatePlan(id, {
        personaId: plan.personaId,
        objetivo: plan.objetivo,
        fechaInicio: plan.fechaInicio,
        fechaFin: plan.fechaFin,
        origen: plan.origen as CreatePlanAlimentacionRequest["origen"],
        nutricionistaId: plan.nutricionistaId,
      })
      return { data: mapPlanNutToMock(res.data), fromApi: true }
    } catch {
      return { data: { ...plan, id } as MockPlanNutricion, fromApi: false }
    }
  },

  async deletePlanNutricion(id: number): Promise<{ fromApi: boolean }> {
    try {
      await nutricionService.suspenderPlan(id)
      return { fromApi: true }
    } catch {
      return { fromApi: false }
    }
  },

  async activarPlanNutricion(id: number): Promise<{ data: MockPlanNutricion; fromApi: boolean }> {
    try {
      const res = await nutricionService.activarPlan(id)
      return { data: mapPlanNutToMock(res.data), fromApi: true }
    } catch {
      return { data: MOCK_PLANES_NUTRICION.find((p) => p.id === id) || { id, personaId: 0, objetivo: "", fechaInicio: "", fechaFin: "", estado: "ACTIVO", origen: "PROFESIONAL", nutricionistaId: 0 }, fromApi: false }
    }
  },

  async finalizarPlanNutricion(id: number): Promise<{ data: MockPlanNutricion; fromApi: boolean }> {
    try {
      const res = await nutricionService.finalizarPlan(id)
      return { data: mapPlanNutToMock(res.data), fromApi: true }
    } catch {
      return { data: MOCK_PLANES_NUTRICION.find((p) => p.id === id) || { id, personaId: 0, objetivo: "", fechaInicio: "", fechaFin: "", estado: "FINALIZADO", origen: "PROFESIONAL", nutricionistaId: 0 }, fromApi: false }
    }
  },

  async getPlanComidas(planId: number): Promise<{ data: MockPlanComida[]; fromApi: boolean }> {
    const { data, fromApi } = await tryApi(
      () => nutricionService.getPlanComidas(planId).then((r) => r.data.map((pc) => ({
        id: pc.id,
        planAlimentacionId: pc.planAlimentacionId,
        comidaId: pc.comidaId,
        diaSemana: pc.diaSemana,
        horario: pc.horario,
        cantidadPorPorcion: pc.cantidadPorPorcion,
        unidadMedida: pc.unidadMedida,
      }))),
      MOCK_PLANES_COMIDA.filter((pc) => pc.planAlimentacionId === planId)
    )
    return { data, fromApi }
  },

  async createPlanComida(pc: Omit<MockPlanComida, "id">): Promise<{ data: MockPlanComida; fromApi: boolean }> {
    try {
      const res = await nutricionService.createPlanComida(pc)
      return { data: { id: res.data.id, ...pc }, fromApi: true }
    } catch {
      return { data: { ...pc, id: Date.now() }, fromApi: false }
    }
  },

  async updatePlanComida(id: number, pc: Partial<MockPlanComida>): Promise<{ data: MockPlanComida; fromApi: boolean }> {
    try {
      const res = await nutricionService.updatePlanComida(id, pc)
      return { data: { id: res.data.id, ...(pc as Omit<MockPlanComida, "id">) }, fromApi: true }
    } catch {
      return { data: { ...pc, id } as MockPlanComida, fromApi: false }
    }
  },

  async deletePlanComida(id: number): Promise<{ fromApi: boolean }> {
    try {
      await nutricionService.deletePlanComida(id)
      return { fromApi: true }
    } catch {
      return { fromApi: false }
    }
  },

  async getComidas(): Promise<{ data: MockComida[]; fromApi: boolean }> {
    const { data, fromApi } = await tryApi(
      () => nutricionService.getAllComidas().then((r) => r.data.map(mapComidaToMock)),
      MOCK_COMIDAS
    )
    return { data, fromApi }
  },

  async createComida(comida: Omit<MockComida, "id">): Promise<{ data: MockComida; fromApi: boolean }> {
    try {
      const res = await nutricionService.createComida({
        nombre: comida.nombre,
        descripcion: comida.descripcion,
        calorias: comida.calorias,
        proteinas: comida.proteinas,
        carbohidratos: comida.carbohidratos,
        grasas: comida.grasas,
        imagen: comida.imagenUrl,
      })
      return { data: mapComidaToMock(res.data), fromApi: true }
    } catch {
      return { data: { ...comida, id: Date.now() }, fromApi: false }
    }
  },

  async updateComida(id: number, comida: Partial<MockComida>): Promise<{ data: MockComida; fromApi: boolean }> {
    try {
      const res = await nutricionService.updateComida(id, {
        nombre: comida.nombre || "",
        descripcion: comida.descripcion || "",
        calorias: comida.calorias || 0,
        proteinas: comida.proteinas || 0,
        carbohidratos: comida.carbohidratos || 0,
        grasas: comida.grasas || 0,
        imagen: comida.imagenUrl,
      })
      return { data: mapComidaToMock(res.data), fromApi: true }
    } catch {
      return { data: { ...comida, id } as MockComida, fromApi: false }
    }
  },

  async deleteComida(id: number): Promise<{ fromApi: boolean }> {
    try {
      await nutricionService.deleteComida(id)
      return { fromApi: true }
    } catch {
      return { fromApi: false }
    }
  },

  async getUsuarios(): Promise<{ data: AdminUser[]; fromApi: boolean }> {
    const { data, fromApi } = await tryApi(
      () => usuariosService.getUsuarios().then((r) => r.data.map(mapUsuarioToAdmin)),
      []
    )
    return { data, fromApi }
  },

  async updateUsuario(id: number, data: Partial<AdminUser>): Promise<{ fromApi: boolean }> {
    try {
      await usuariosService.updateUsuario(id, {
        correo: data.correo,
        nickName: data.nickName,
        ...(data.imagen !== undefined && { imagen: data.imagen }),
      })
      if (data.roles) {
        const rolesIds = data.roles.map((r) => ROLE_IDS[r]).filter(Boolean)
        if (rolesIds.length > 0) {
          await usuariosService.updateRoles(id, rolesIds)
        }
      }
      return { fromApi: true }
    } catch {
      return { fromApi: false }
    }
  },

  async deleteUsuario(id: number): Promise<{ fromApi: boolean }> {
    try {
      await usuariosService.deleteUsuario(id)
      return { fromApi: true }
    } catch {
      return { fromApi: false }
    }
  },

  registerUsuario: (correo: string, nickName: string, contrasena: string, rolId: number) =>
    usuariosAPI.post("/registrar", { correo, nickName, contrasena, rolId }),

  updateRoles: (usuarioId: number, rolesIds: number[]) =>
    usuariosService.updateRoles(usuarioId, rolesIds),

  async getDashboardStats(): Promise<{ data: AdminStats; fromApi: boolean }> {
    const fallback: AdminStats = {
      totalUsuarios: 0,
      usuariosActivos: 0,
      usuariosNuevosMes: 0,
      totalReservasMes: 0,
      asistenciaPromedio: 0,
      distribucionRoles: { ADMINISTRADOR: 0, USUARIO: 0, ENTRENADOR: 0, MEDICO: 0 },
    }
    const { data: usuarios, fromApi: apiUsers } = await tryApi(
      () => usuariosService.getUsuarios().then((r) => r.data),
      []
    )
    if (!apiUsers) return { data: fallback, fromApi: false }

    const distribucionRoles: Record<AdminRole, number> = {
      ADMINISTRADOR: 0, USUARIO: 0, ENTRENADOR: 0, MEDICO: 0,
    }
    let activos = 0
    const ahora = new Date()
    const mesActual = ahora.getMonth()
    const anioActual = ahora.getFullYear()
    let nuevosMes = 0

    for (const u of usuarios) {
      if (u.estado) activos++
      for (const r of u.roles || []) {
        const mapped = ROLE_MAP[r]
        if (mapped) distribucionRoles[mapped]++
      }
      if (u.fechaCreacion) {
        const f = new Date(u.fechaCreacion)
        if (f.getMonth() === mesActual && f.getFullYear() === anioActual) nuevosMes++
      }
    }

    let entrenos = 0
    try {
      const planes = await entrenamientoService.getPlanes()
      entrenos = planes.length
    } catch { /* ignore */ }

    const stats: AdminStats = {
      totalUsuarios: usuarios.length,
      usuariosActivos: activos,
      usuariosNuevosMes: nuevosMes,
      totalReservasMes: entrenos,
      asistenciaPromedio: usuarios.length > 0 ? Math.round((activos / usuarios.length) * 100) : 0,
      distribucionRoles,
    }

    return { data: stats, fromApi: true }
  },

  async getReportes(): Promise<{ data: AdminReportRow[]; fromApi: boolean }> {
    return tryApi(async () => {
      const ahora = new Date()
      const inicioSemana = new Date(ahora)
      inicioSemana.setDate(ahora.getDate() - ahora.getDay())
      inicioSemana.setHours(0, 0, 0, 0)
      const inicioMes = new Date(ahora.getFullYear(), ahora.getMonth(), 1)

      const [asistenciaRes, reservas, entrenamiento, nutricion] = await Promise.allSettled([
        asistenciaService.obtenerTodasLasAsistencias(),
        reservaService.getReservasLugar(),
        entrenamientoService.getDashboardStats(),
        nutricionService.getAllPlanes(),
      ])

      const reports: AdminReportRow[] = []

      if (asistenciaRes.status === "fulfilled") {
        const asistencias = asistenciaRes.value?.data
        if (Array.isArray(asistencias)) {
          const semanaActual = asistencias.filter((a) => {
            const f = new Date(a.fecha)
            return f >= inicioSemana && f <= ahora
          }).length
          const semanaAnterior = asistencias.filter((a) => {
            const f = new Date(a.fecha)
            const finSemanaAnt = new Date(inicioSemana)
            finSemanaAnt.setDate(finSemanaAnt.getDate() - 7)
            return f >= finSemanaAnt && f < inicioSemana
          }).length
          reports.push({
            id: 1,
            titulo: `Asistencia Semanal - Sem ${getWeekNumber(ahora)}`,
            tipo: "asistencia",
            fecha: ahora.toISOString().slice(0, 10),
            valor: semanaActual,
            estado: semanaAnterior > 0 ? "completado" : "pendiente",
          })
        }
      }

      if (reservas.status === "fulfilled") {
        const data = reservas.value?.data
        if (Array.isArray(data)) {
          const reservasMes = data.filter((r) => {
            const f = new Date(r.res_lug_fecha_creacion || "")
            return f >= inicioMes && f <= ahora
          }).length
          reports.push({
            id: 2,
            titulo: `Reservas Mensuales - ${getMonthName(ahora)}`,
            tipo: "reservas",
            fecha: ahora.toISOString().slice(0, 10),
            valor: reservasMes,
            estado: reservasMes > 0 ? "completado" : "pendiente",
          })
        }
      }

      if (entrenamiento.status === "fulfilled") {
        const stats = entrenamiento.value
        if (stats && typeof stats.totalPlanes === "number") {
          const progreso = stats.totalPlanes > 0
            ? Math.round((stats.planesActivos / stats.totalPlanes) * 100)
            : 0
          reports.push({
            id: 3,
            titulo: "Progreso Promedio Usuarios",
            tipo: "progreso",
            fecha: ahora.toISOString().slice(0, 10),
            valor: progreso,
            estado: stats.totalPlanes > 0 ? "completado" : "pendiente",
          })
        }
      }

      if (nutricion.status === "fulfilled") {
        const data = nutricion.value?.data
        if (Array.isArray(data)) {
          const planesActivos = data.filter(
            (p) => p.pla_estado === "activo"
          ).length
          reports.push({
            id: 4,
            titulo: "Planes Nutricionales Activos",
            tipo: "nutricion",
            fecha: ahora.toISOString().slice(0, 10),
            valor: planesActivos,
            estado: planesActivos > 0 ? "completado" : "pendiente",
          })
        }
      }

      return reports
    }, MOCK_REPORTS)
  },

  async getReportesDashboard(): Promise<{ data: AdminReportDashboard[]; fromApi: boolean }> {
    return tryApi(async () => {
      const ahora = new Date()
      const inicioSemana = new Date(ahora)
      inicioSemana.setDate(ahora.getDate() - ahora.getDay())
      inicioSemana.setHours(0, 0, 0, 0)
      const inicioMes = new Date(ahora.getFullYear(), ahora.getMonth(), 1)

      const [asistenciaRes, reservasRes, lugaresRes, statsRes, , nutricionRes, usuariosRes, ejerciciosRes] =
        await Promise.allSettled([
          asistenciaService.obtenerTodasLasAsistencias(),
          reservaService.getReservasLugar(),
          reservaService.getLugares(),
          entrenamientoService.getDashboardStats(),
          entrenamientoService.getPlanes(),
          nutricionService.getAllPlanes(),
          usuariosService.getUsuarios(),
          entrenamientoService.getEjercicios(),
        ])

      const reports: AdminReportDashboard[] = []

      // 1. Asistencia Semanal
      if (asistenciaRes.status === "fulfilled") {
        const asistencias = asistenciaRes.value?.data
        if (Array.isArray(asistencias)) {
          const diasSemana = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
          const conteo = [0, 0, 0, 0, 0, 0, 0]
          asistencias.forEach((a) => {
            const f = new Date(a.fecha)
            if (f >= inicioSemana && f <= ahora) {
              const dia = (f.getDay() + 6) % 7
              conteo[dia]++
            }
          })
          const total = conteo.reduce((s, v) => s + v, 0)
          reports.push({
            id: 1,
            titulo: "Asistencia Semanal",
            descripcion: "Asistencias por día de la semana",
            tipo: "bar",
            metrica: `${total} asistencias esta semana`,
            chartData: {
              labels: diasSemana,
              datasets: [{ label: "Asistencias", data: conteo, backgroundColor: ["#6366f1"] }],
            },
          })
        }
      }

      // 2. Reservas por Lugar
      if (reservasRes.status === "fulfilled" && lugaresRes.status === "fulfilled") {
        const reservas = reservasRes.value?.data
        const lugares = lugaresRes.value?.data
        if (Array.isArray(reservas) && Array.isArray(lugares)) {
          const lugarMap: Record<number, string> = {}
          lugares.forEach((l) => { lugarMap[l.lug_id] = l.lug_nombre })
          const conteo: Record<string, number> = {}
          reservas.forEach((r) => {
            const f = new Date(r.res_lug_fecha_creacion || "")
            if (f >= inicioMes && f <= ahora) {
              const nombre = lugarMap[r.lug_id] || `Lugar #${r.lug_id}`
              conteo[nombre] = (conteo[nombre] || 0) + 1
            }
          })
          const labels = Object.keys(conteo)
          const valores = Object.values(conteo)
          const colores = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#06b6d4"]
          reports.push({
            id: 2,
            titulo: "Reservas por Lugar",
            descripcion: "Distribución de reservas del mes",
            tipo: "doughnut",
            metrica: `${valores.reduce((s, v) => s + v, 0)} reservas totales`,
            chartData: {
              labels,
              datasets: [{ label: "Reservas", data: valores, backgroundColor: colores.slice(0, labels.length) }],
            },
          })
        }
      }

      // 3. Planes de Entrenamiento
      if (statsRes.status === "fulfilled") {
        const stats = statsRes.value
        if (stats && typeof stats.totalPlanes === "number") {
          reports.push({
            id: 3,
            titulo: "Planes de Entrenamiento",
            descripcion: "Distribución por estado",
            tipo: "bar",
            metrica: `${stats.planesActivos} activos de ${stats.totalPlanes} total`,
            chartData: {
              labels: ["Activos", "Pendientes"],
              datasets: [{
                label: "Planes",
                data: [stats.planesActivos, stats.planesPendientes],
                backgroundColor: ["#10b981", "#f59e0b"],
              }],
            },
          })
        }
      }

      // 4. Planes de Nutrición
      if (nutricionRes.status === "fulfilled") {
        const planes = nutricionRes.value?.data
        if (Array.isArray(planes)) {
          const conteo: Record<string, number> = { profesional: 0, ia: 0, mixto: 0 }
          planes.forEach((p) => {
            if (p.pla_estado === "activo") {
              conteo[p.pla_origen] = (conteo[p.pla_origen] || 0) + 1
            }
          })
          const labels = Object.keys(conteo).map((k) => k.charAt(0).toUpperCase() + k.slice(1))
          const valores = Object.values(conteo)
          reports.push({
            id: 4,
            titulo: "Planes de Nutrición",
            descripcion: "Planes activos por origen",
            tipo: "doughnut",
            metrica: `${valores.reduce((s, v) => s + v, 0)} planes activos`,
            chartData: {
              labels,
              datasets: [{ label: "Planes", data: valores, backgroundColor: ["#6366f1", "#f59e0b", "#10b981"] }],
            },
          })
        }
      }

      // 5. Usuarios
      if (usuariosRes.status === "fulfilled") {
        const usuarios = usuariosRes.value?.data
        if (Array.isArray(usuarios)) {
          const porRol: Record<string, number> = {}
          let activos = 0
          let inactivos = 0
          usuarios.forEach((u) => {
            const rol = u.roles?.[0] || "USUARIO"
            porRol[rol] = (porRol[rol] || 0) + 1
            if (u.estado) activos++
            else inactivos++
          })
          const rolLabels = Object.keys(porRol).map((r) => ROLE_LABELS[r as AdminRole] || r)
          const rolValores = Object.values(porRol)
          reports.push({
            id: 5,
            titulo: "Usuarios",
            descripcion: "Distribución por rol y estado",
            tipo: "doughnut",
            metrica: `${activos} activos / ${inactivos} inactivos`,
            chartData: {
              labels: rolLabels,
              datasets: [{ label: "Usuarios", data: rolValores, backgroundColor: ["#ef4444", "#10b981", "#f59e0b", "#6366f1"] }],
            },
          })
        }
      }

      // 6. Ejercicios por Grupo Muscular
      if (ejerciciosRes.status === "fulfilled") {
        const ejercicios = ejerciciosRes.value
        if (Array.isArray(ejercicios)) {
          const conteo: Record<string, number> = {}
          ejercicios.forEach((e) => {
            const grupo = e.grupoMuscular || "Otro"
            conteo[grupo] = (conteo[grupo] || 0) + 1
          })
          const labels = Object.keys(conteo)
          const valores = Object.values(conteo)
          const colores = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#14b8a6"]
          reports.push({
            id: 6,
            titulo: "Ejercicios",
            descripcion: "Ejercicios por grupo muscular",
            tipo: "bar",
            metrica: `${ejercicios.length} ejercicios totales`,
            chartData: {
              labels,
              datasets: [{ label: "Ejercicios", data: valores, backgroundColor: colores.slice(0, labels.length) }],
            },
          })
        }
      }

      return reports
    }, [] as AdminReportDashboard[])
  },
}
