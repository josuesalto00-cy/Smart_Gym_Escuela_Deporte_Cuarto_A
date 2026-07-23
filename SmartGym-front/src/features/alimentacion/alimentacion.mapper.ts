import type {
  PlanComida,
  Comida,
  MealEntry,
  MealCategory,
  DayPlan,
} from './alimentacion.types';
import type { PlanComidaAPI, ComidaAPI } from '../../services/nutricionService';

const DIA_SEMANA_MAP: Record<string, string> = {
  LUNES: 'lunes',
  MARTES: 'martes',
  MIERCOLES: 'miercoles',
  JUEVES: 'jueves',
  VIERNES: 'viernes',
  SABADO: 'sabado',
  DOMINGO: 'domingo',
};

const UNIDAD_MAP: Record<string, string> = {
  GRAMOS: 'gramos',
  MILILITROS: 'mililitros',
  UNIDAD: 'unidad',
  TAZA: 'taza',
  CUCHARADA: 'cucharada',
};

const DOW_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

function getCategoryFromTime(horario: string): MealCategory {
  const hour = parseInt(horario.split(':')[0], 10);
  if (hour >= 5 && hour < 11) return 'Desayuno';
  if (hour >= 11 && hour < 17) return 'Almuerzo';
  return 'Merienda';
}

function trimHorario(horario: string): string {
  return horario.length > 5 ? horario.slice(0, 5) : horario;
}

export function mapPlanComidaAPI(api: PlanComidaAPI): PlanComida {
  return {
    plan_com_id: String(api.id),
    pla_id: String(api.planAlimentacionId),
    com_id: String(api.comidaId),
    plan_com_dia_semana: (DIA_SEMANA_MAP[api.diaSemana] ?? api.diaSemana.toLowerCase()) as PlanComida['plan_com_dia_semana'],
    plan_com_horario: trimHorario(api.horario),
    plan_com_cantidad_por_porcion: api.cantidadPorPorcion,
    plan_com_unidad_medida: (UNIDAD_MAP[api.unidadMedida] ?? api.unidadMedida.toLowerCase()) as PlanComida['plan_com_unidad_medida'],
    plan_com_fecha_creacion: api.fechaCreacion,
    plan_com_fecha_seguimiento: api.fechaSeguimiento,
  };
}

export function mapComidaAPI(api: ComidaAPI): Comida {
  return {
    com_id: String(api.id),
    com_nombre: api.nombre,
    com_descripcion: api.descripcion,
    com_imagen: api.imagen,
    com_calorias: api.calorias,
    com_proteinas: api.proteinas,
    com_carbohidratos: api.carbohidratos,
    com_grasas: api.grasas,
  };
}

export function mapPlanComidaToMealEntry(
  planComida: PlanComida,
  comida: Comida,
  category: MealCategory,
): MealEntry {
  return {
    id: planComida.plan_com_id,
    category,
    title: comida.com_nombre,
    time: planComida.plan_com_horario,
    description: comida.com_descripcion,
    portion: `${planComida.plan_com_cantidad_por_porcion} ${planComida.plan_com_unidad_medida}`,
    image: comida.com_imagen,
    icon: '',
    kcal: comida.com_calorias,
    protein: comida.com_proteinas,
    carbs: comida.com_carbohidratos,
    fat: comida.com_grasas,
    done: false,
  };
}

export function buildDayPlans(
  planComidas: PlanComida[],
  comidas: Comida[],
): DayPlan[] {
  const comidaMap = new Map(comidas.map((c) => [c.com_id, c]));

  const today = new Date();
  const dow = today.getDay();
  const mondayOffset = dow === 0 ? -6 : 1 - dow;
  const monday = new Date(today);
  monday.setDate(today.getDate() + mondayOffset);
  monday.setHours(0, 0, 0, 0);

  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  const mealsByDay = new Map<string, MealEntry[]>();

  for (const pc of planComidas) {
    const diaKey = DIA_SEMANA_MAP[pc.plan_com_dia_semana] ?? pc.plan_com_dia_semana.toLowerCase();
    const comida = comidaMap.get(pc.com_id);
    if (!comida) continue;

    const category = getCategoryFromTime(pc.plan_com_horario);
    const meal = mapPlanComidaToMealEntry(pc, comida, category);

    if (!mealsByDay.has(diaKey)) mealsByDay.set(diaKey, []);
    mealsByDay.get(diaKey)!.push(meal);
  }

  const dayKeys = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];

  return weekDates.map((date, i) => {
    const d = new Date(`${date}T12:00:00`);
    const dayKey = dayKeys[i];
    const meals = mealsByDay.get(dayKey) ?? [];

    return {
      date,
      dayOfWeek: DOW_NAMES[d.getDay()],
      label: `${DOW_NAMES[d.getDay()]} \u00B7 ${d.getDate()}`,
      meals,
    };
  });
}
