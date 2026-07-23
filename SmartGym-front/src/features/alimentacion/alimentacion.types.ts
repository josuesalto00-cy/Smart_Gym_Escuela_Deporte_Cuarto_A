export interface PlanAlimentacion {
  pla_id: string;
  pla_per_id: string;
  pla_objetivo: string;
  pla_fecha_inicio: string;
  pla_fecha_fin: string;
  pla_fecha_creacion: string;
  pla_origen: 'profesional' | 'ia' | 'mixto';
  pla_nut_pro_id: string;
  pla_estado: 'activo' | 'finalizado' | 'suspendido';
  pla_fecha_actualizacion: string;
}

export interface PlanComida {
  plan_com_id: string;
  pla_id: string;
  com_id: string;
  plan_com_dia_semana:
    | 'lunes'
    | 'martes'
    | 'miercoles'
    | 'jueves'
    | 'viernes'
    | 'sabado'
    | 'domingo';
  plan_com_horario: string;
  plan_com_cantidad_por_porcion: number;
  plan_com_unidad_medida:
    | 'gramos'
    | 'mililitros'
    | 'unidad'
    | 'taza'
    | 'cucharada';
  plan_com_fecha_creacion: string;
  plan_com_fecha_seguimiento: string;
}

export interface Comida {
  com_id: string;
  com_nombre: string;
  com_descripcion: string;
  com_imagen: string;
  com_calorias: number;
  com_proteinas: number;
  com_carbohidratos: number;
  com_grasas: number;
}

export type MealCategory = 'Desayuno' | 'Almuerzo' | 'Merienda';

export interface MealEntry {
  id: string;
  category: MealCategory;
  title: string;
  time: string;
  description: string;
  portion: string;
  image: string;
  icon: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  done: boolean;
}

export interface MacroAmount {
  current: number;
  goal: number;
}

export interface NutritionSummaryData {
  consumedKcal: number;
  goalKcal: number;
  macros: {
    protein: MacroAmount;
    carbs: MacroAmount;
    fat: MacroAmount;
  };
}

export interface DayPlan {
  date: string;
  dayOfWeek: string;
  label: string;
  meals: MealEntry[];
}

export interface Supplement {
  id: string;
  name: string;
  dose: string;
  time: string;
  done: boolean;
}

export interface ScheduleBlock {
  day: string;
  hours: string;
}

export interface NutritionistData {
  name: string;
  role: string;
  avatar: string;
  scheduleBlocks: ScheduleBlock[];
}

export interface Hidratacion {
  id: number;
  personaId: number;
  botellasDia: number;
  fecha: string;
}
