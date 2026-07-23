import type {
  DayPlan,
  MealEntry,
  Supplement,
  NutritionistData,
} from './alimentacion.types';

const DOW_ES = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];

function getWeekDates(): string[] {
  const today = new Date();
  const dow = today.getDay();
  const mondayOffset = dow === 0 ? -6 : 1 - dow;
  const monday = new Date(today);
  monday.setDate(today.getDate() + mondayOffset);
  monday.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split('T')[0];
  });
}

function isMealDone(date: string, time: string): boolean {
  const now = new Date();
  const mealTime = new Date(`${date}T${time}:00`);
  return mealTime.getTime() < now.getTime();
}

type MealDraft = Omit<MealEntry, 'done'>;

const MEALS_BY_DAY: MealDraft[][] = [
  [
    {
      id: 'm1',
      category: 'Desayuno',
      title: 'Tostadas de aguacate con huevo',
      time: '07:30',
      description:
        'Pan integral con aguacate machacado, huevo pochado y semillas de sésamo',
      portion: '2 unidades',
      image: '',
      icon: 'coffee',
      kcal: 420,
      protein: 22,
      carbs: 38,
      fat: 22,
    },
    {
      id: 'm2',
      category: 'Almuerzo',
      title: 'Pechuga de pollo con arroz integral',
      time: '13:00',
      description:
        'Pechuga a la plancha con arroz integral y brócoli al vapor',
      portion: '1 porción',
      image: '',
      icon: 'utensils',
      kcal: 620,
      protein: 52,
      carbs: 65,
      fat: 12,
    },
    {
      id: 'm3',
      category: 'Merienda',
      title: 'Batido de proteína con plátano',
      time: '17:00',
      description:
        'Proteína whey, plátano, avena y leche de almendras',
      portion: '1 vaso',
      image: '',
      icon: 'apple',
      kcal: 340,
      protein: 35,
      carbs: 42,
      fat: 6,
    },
  ],
  [
    {
      id: 'm4',
      category: 'Desayuno',
      title: 'Avena con frutos rojos',
      time: '07:30',
      description:
        'Avena cocida con arándanos, fresas y almendras picadas',
      portion: '1 taza',
      image: '',
      icon: 'coffee',
      kcal: 380,
      protein: 16,
      carbs: 52,
      fat: 14,
    },
    {
      id: 'm4b',
      category: 'Desayuno',
      title: 'Batido de proteína con plátano',
      time: '10:00',
      description: 'Proteína en polvo, leche de almendra y plátano',
      portion: '1 unidad',
      image: '',
      icon: 'batido',
      kcal: 190,
      protein: 27,
      carbs: 21,
      fat: 3,
    },
    {
      id: 'm5',
      category: 'Almuerzo',
      title: 'Salmón al horno con quinoa',
      time: '13:00',
      description:
        'Salmón al horno con quinoa tricolor y espárragos trigueros',
      portion: '1 porción',
      image: '',
      icon: 'utensils',
      kcal: 580,
      protein: 45,
      carbs: 48,
      fat: 22,
    },
    {
      id: 'm6',
      category: 'Merienda',
      title: 'Yogur griego con granola',
      time: '17:00',
      description:
        'Yogur griego natural con granola casera y miel de abeja',
      portion: '200g',
      image: '',
      icon: 'apple',
      kcal: 310,
      protein: 18,
      carbs: 42,
      fat: 8,
    },
    {
      id: 'm6b',
      category: 'Merienda',
      title: 'Ensalada de frutas con chía',
      time: '19:30',
      description: 'Frutas mixtas con semillas de chía y miel',
      portion: '1 taza',
      image: '',
      icon: 'ensalada',
      kcal: 200,
      protein: 6,
      carbs: 38,
      fat: 4,
    },
  ],
  [
    {
      id: 'm7',
      category: 'Desayuno',
      title: 'Huevos revueltos con espinaca',
      time: '07:30',
      description:
        '3 huevos revueltos con espinaca fresca y champiñones',
      portion: '1 plato',
      image: '',
      icon: 'coffee',
      kcal: 350,
      protein: 28,
      carbs: 12,
      fat: 22,
    },
    {
      id: 'meal-006',
      category: 'Desayuno',
      title: 'Batido de proteína con avena',
      time: '10:00',
      description: 'Proteína en polvo, avena y leche de almendra',
      portion: '1 unidad',
      image: '',
      icon: 'batido',
      kcal: 210,
      protein: 25,
      carbs: 24,
      fat: 4,
    },
    {
      id: 'm8',
      category: 'Almuerzo',
      title: 'Lentejas guisadas con verduras',
      time: '13:00',
      description:
        'Lentejas estofadas con zanahoria, papa y calabaza',
      portion: '1 plato',
      image: '',
      icon: 'utensils',
      kcal: 520,
      protein: 32,
      carbs: 72,
      fat: 8,
    },
    {
      id: 'm9',
      category: 'Merienda',
      title: 'Mix de frutos secos',
      time: '17:00',
      description: 'Almendras, nueces y cashews con una manzana',
      portion: '40g + 1 fruta',
      image: '',
      icon: 'apple',
      kcal: 280,
      protein: 8,
      carbs: 32,
      fat: 16,
    },
    {
      id: 'meal-008',
      category: 'Merienda',
      title: 'Yogur griego con miel',
      time: '19:00',
      description: 'Yogur griego natural con miel de abeja y nueces',
      portion: '200g',
      image: '',
      icon: 'yogur',
      kcal: 220,
      protein: 15,
      carbs: 26,
      fat: 6,
    },
  ],
  [
    {
      id: 'm10',
      category: 'Desayuno',
      title: 'Pan integral con mantequilla de maní',
      time: '07:30',
      description:
        '2 tostadas integrales con mantequilla de maní y banana',
      portion: '2 tostadas',
      image: '',
      icon: 'coffee',
      kcal: 410,
      protein: 14,
      carbs: 55,
      fat: 18,
    },
    {
      id: 'm11',
      category: 'Almuerzo',
      title: 'Tacos de carne molida',
      time: '13:00',
      description:
        'Tortillas de maíz con carne molida, guacamole y pico de gallo',
      portion: '3 tacos',
      image: '',
      icon: 'utensils',
      kcal: 590,
      protein: 38,
      carbs: 52,
      fat: 26,
    },
    {
      id: 'm12',
      category: 'Merienda',
      title: 'Batido verde',
      time: '17:00',
      description:
        'Espinaca, piña, pepino y proteína vegetal',
      portion: '1 vaso',
      image: '',
      icon: 'apple',
      kcal: 280,
      protein: 30,
      carbs: 38,
      fat: 4,
    },
  ],
  [
    {
      id: 'm13',
      category: 'Desayuno',
      title: 'Pancakes de avena',
      time: '07:30',
      description:
        'Pancakes de avena con miel y frutas frescas',
      portion: '3 unidades',
      image: '',
      icon: 'coffee',
      kcal: 440,
      protein: 20,
      carbs: 58,
      fat: 14,
    },
    {
      id: 'm14',
      category: 'Almuerzo',
      title: 'Pasta integral boloñesa',
      time: '13:00',
      description:
        'Penne integral con ragú de pavo y parmesano',
      portion: '1 plato',
      image: '',
      icon: 'utensils',
      kcal: 650,
      protein: 42,
      carbs: 78,
      fat: 18,
    },
    {
      id: 'm15',
      category: 'Merienda',
      title: 'Barra de proteína y fruta',
      time: '17:00',
      description:
        'Barra proteica de chocolate y una pera',
      portion: '1 barra + 1 fruta',
      image: '',
      icon: 'apple',
      kcal: 320,
      protein: 25,
      carbs: 40,
      fat: 8,
    },
  ],
  [
    {
      id: 'm16',
      category: 'Desayuno',
      title: 'Huevos Benedict',
      time: '09:00',
      description:
        'Huevos pochados sobre muffin inglés con salsa holandesa',
      portion: '2 unidades',
      image: '',
      icon: 'coffee',
      kcal: 480,
      protein: 30,
      carbs: 28,
      fat: 26,
    },
    {
      id: 'm17',
      category: 'Almuerzo',
      title: 'Ensalada César con pollo',
      time: '14:00',
      description:
        'Lechuga romana, pollo a la parrilla, crutones y parmesano',
      portion: '1 grande',
      image: '',
      icon: 'utensils',
      kcal: 450,
      protein: 42,
      carbs: 22,
      fat: 22,
    },
    {
      id: 'm18',
      category: 'Merienda',
      title: 'Smoothie bowl de açaí',
      time: '17:00',
      description:
        'Puré de açaí con granola, coco rallado y frutas',
      portion: '1 bowl',
      image: '',
      icon: 'apple',
      kcal: 310,
      protein: 8,
      carbs: 52,
      fat: 10,
    },
  ],
  [
    {
      id: 'm19',
      category: 'Desayuno',
      title: 'Tortilla española',
      time: '09:00',
      description:
        'Tortilla de patatas con cebolla y pan rústico',
      portion: '2 porciones',
      image: '',
      icon: 'coffee',
      kcal: 420,
      protein: 24,
      carbs: 35,
      fat: 22,
    },
    {
      id: 'm20',
      category: 'Almuerzo',
      title: 'Pizza casera integral',
      time: '14:00',
      description:
        'Masa integral con tomate, mozzarella, vegetales y jamón',
      portion: '2 porciones',
      image: '',
      icon: 'utensils',
      kcal: 580,
      protein: 28,
      carbs: 62,
      fat: 22,
    },
    {
      id: 'm21',
      category: 'Merienda',
      title: 'Fresas con chocolate',
      time: '18:00',
      description:
        'Fresas frescas bañadas en chocolate negro 70%',
      portion: '150g',
      image: '',
      icon: 'apple',
      kcal: 250,
      protein: 4,
      carbs: 38,
      fat: 12,
    },
  ],
];

const DATES = getWeekDates();

export const MOCK_WEEK_PLANS: DayPlan[] = MEALS_BY_DAY.map((dayMeals, i) => {
  const date = DATES[i];
  const d = new Date(`${date}T12:00:00`);
  return {
    date,
    dayOfWeek: DOW_ES[d.getDay()],
    label: `${DOW_ES[d.getDay()]} \u00B7 ${d.getDate()}`,
    meals: dayMeals.map((m) => ({
      ...m,
      done: isMealDone(date, m.time),
    })),
  };
});

export const MOCK_NUTRITIONIST: NutritionistData = {
  name: 'Dra. Laura Martínez',
  role: 'Nutricionista Deportiva',
  avatar: '',
  scheduleBlocks: [
    { day: 'Lunes, Miércoles', hours: '8:00 - 14:00' },
    { day: 'Viernes', hours: '10:00 - 18:00' },
  ],
};

export const MOCK_GOAL_KCAL = 2500;
export const MOCK_GOAL_ML = 1500;

export const MOCK_SUPPLEMENTS: Supplement[] = [
  { id: 's1', name: 'Creatina', dose: '5g', time: '08:00', done: true },
  {
    id: 's2',
    name: 'Vitamina D',
    dose: '2000 UI',
    time: '08:00',
    done: true,
  },
  {
    id: 's3',
    name: 'Omega 3',
    dose: '1000mg',
    time: '13:00',
    done: false,
  },
  {
    id: 's4',
    name: 'Magnesio',
    dose: '400mg',
    time: '21:00',
    done: false,
  },
  { id: 's5', name: 'Zinc', dose: '30mg', time: '21:00', done: false },
];
