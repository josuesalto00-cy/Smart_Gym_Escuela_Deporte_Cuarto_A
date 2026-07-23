import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import type {
  DayPlan,
  Supplement,
  NutritionSummaryData,
  PlanAlimentacion,
} from '../alimentacion.types';
import { MOCK_SUPPLEMENTS, MOCK_GOAL_ML } from '../alimentacion.mock';
import { useAuth } from '../../../contexts/AuthContext';
import { personaService } from '../../../services/personaService';
import { nutricionService } from '../../../services/nutricionService';
import { iaService } from '../../../services/iaService';
import type { AIPlanNutricional } from '../../../services/iaService';
import {
  mapPlanComidaAPI,
  mapComidaAPI,
  buildDayPlans,
} from '../alimentacion.mapper';

const DAY_LABELS = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];

function getRelativeLabel(dateStr: string): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(`${dateStr}T00:00:00`);
  const diff = Math.round(
    (date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (diff === 0) return 'Hoy';
  if (diff === -1) return 'Ayer';
  if (diff === 1) return 'Ma\u00F1ana';
  const dow = DAY_LABELS[date.getDay()];
  return `${dow} \u00B7 ${date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}`;
}

function getTodayShiftedIndex(): number {
  const dow = new Date().getDay();
  return dow === 0 ? 6 : dow - 1;
}

const EMPTY_PLANS: DayPlan[] = [];
const ML_PER_CUP = 250;

export function useAlimentacion() {
  const { user } = useAuth();
  const todayShifted = getTodayShiftedIndex();

  const [selectedDayIndex, setSelectedDayIndex] = useState(todayShifted);
  const [consumedMl, setConsumedMl] = useState(0);
  const [supplements, setSupplements] = useState<Supplement[]>(MOCK_SUPPLEMENTS);
  const [showWeekPicker, setShowWeekPicker] = useState(false);

  const [weekPlans, setWeekPlans] = useState<DayPlan[]>(EMPTY_PLANS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [personaId, setPersonaId] = useState<number | null>(null);
  const [hidratacionId, setHidratacionId] = useState<number | null>(null);
  const [aiPlan, setAiPlan] = useState<AIPlanNutricional | null>(null);

  const consumedMlRef = useRef(0);

  useEffect(() => {
    consumedMlRef.current = consumedMl;
  }, [consumedMl]);

  useEffect(() => {
    if (!user) return;

    let cancelled = false;

    async function fetchPlans() {
      try {
        setError(null);

        const { data: persona } = await personaService.getPersonaByUsuarioId(user.id);
        if (!cancelled) setPersonaId(Number(persona.perId));

        try {
          const { data } = await iaService.buscarPlanNutricion(Number(persona.perId));
          const items = Array.isArray(data) ? data : [data];
          const plan = items.find((item) => item?.plan_nutricional)?.plan_nutricional ?? null;
          if (!cancelled) setAiPlan(plan);
        } catch {
          // no hay plan IA para esta persona
        }

        let planes: PlanAlimentacion[] = [];
        try {
          const res = await nutricionService.getPlanesByPersona(persona.perId);
          planes = res.data ?? [];
        } catch {
          // 404: no hay planes para esta persona, se maneja como lista vacía
        }

        const planActivo = planes.find(
          (p) => (p as any).pla_estado === 'activo' || (p as any).estado === 'ACTIVO' || (p as any).estado === 'activo',
        );

        let plans: DayPlan[];
        if (!planActivo) {
          plans = buildDayPlans([], []);
        } else {
          const { data: planComidasAPI } = await nutricionService.getPlanComidas(planActivo.id);
          const planComidas = planComidasAPI.map(mapPlanComidaAPI);

          const comidaIds = [...new Set(planComidas.map((pc) => Number(pc.com_id)))];
          const comidasResponses = await Promise.all(
            comidaIds.map((id) => nutricionService.getComida(id)),
          );
          const comidas = comidasResponses.map((r) => mapComidaAPI(r.data));

          plans = buildDayPlans(planComidas, comidas);
        }

        if (!cancelled) {
          setWeekPlans(plans);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setWeekPlans((prev) => (prev.length === 0 ? buildDayPlans([], []) : prev));
          setError(err instanceof Error ? err.message : 'Error al cargar el plan de alimentación');
          setLoading(false);
        }
      }
    }

    fetchPlans();

    return () => {
      cancelled = true;
    };
  }, [user]);

  const selectedDay = weekPlans[selectedDayIndex] ?? weekPlans[0];

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);
  const isFutureDay = !!selectedDay && selectedDay.date > todayStr;

  useEffect(() => {
    if (personaId === null || !selectedDay) return;

    let cancelled = false;
    const fecha = selectedDay.date;

    async function fetchHidratacion() {
      // Los días futuros todavía no tienen (ni pueden tener) registro:
      // arrancan siempre en 0 sin pegarle al backend.
      if (fecha > todayStr) {
        setConsumedMl(0);
        setHidratacionId(null);
        return;
      }

      try {
        const { data } = await nutricionService.getHidratacionByPersonaYFecha(
          String(personaId),
          fecha,
        );
        if (cancelled) return;
        setConsumedMl(data.botellasDia * ML_PER_CUP);
        setHidratacionId(data.id);
      } catch {
        // 404: todavía no hay registro de hidratación para ese día
        if (!cancelled) {
          setConsumedMl(0);
          setHidratacionId(null);
        }
      }
    }

    fetchHidratacion();

    return () => {
      cancelled = true;
    };
  }, [personaId, selectedDay, todayStr]);

  const dayLabel = useMemo(
    () => (selectedDay ? getRelativeLabel(selectedDay.date) : ''),
    [selectedDay],
  );
  const isToday = selectedDayIndex === todayShifted;

  const summary = useMemo<NutritionSummaryData>(() => {
    const meals = selectedDay?.meals ?? [];
    const consumedKcal = meals.reduce((sum, m) => sum + (m.done ? m.kcal : 0), 0);
    const protein = meals.reduce((sum, m) => sum + (m.done ? m.protein : 0), 0);
    const carbs = meals.reduce((sum, m) => sum + (m.done ? m.carbs : 0), 0);
    const fat = meals.reduce((sum, m) => sum + (m.done ? m.fat : 0), 0);
    return {
      consumedKcal,
      goalKcal: 2500,
      macros: {
        protein: { current: protein, goal: 180 },
        carbs: { current: carbs, goal: 300 },
        fat: { current: fat, goal: 80 },
      },
    };
  }, [selectedDay]);

  const prevDay = useCallback(() => {
    setSelectedDayIndex((i) => Math.max(0, i - 1));
  }, []);

  const nextDay = useCallback(() => {
    setSelectedDayIndex((i) => Math.min(6, i + 1));
  }, []);

  const selectDay = useCallback((index: number) => {
    setSelectedDayIndex(index);
  }, []);

  const addCup = useCallback(async () => {
    if (!selectedDay || isFutureDay) return;

    const prev = consumedMlRef.current;
    const newMl = Math.min(prev + ML_PER_CUP, 3000);
    consumedMlRef.current = newMl;
    setConsumedMl(newMl);

    if (personaId === null) return;

    const botellasDia = newMl / ML_PER_CUP;

    try {
      const { data } = await nutricionService.registrarHidratacion({
        personaId,
        botellasDia,
        fecha: selectedDay.date,
      });
      setHidratacionId(data.id);
    } catch (err) {
      console.error('[Hidratacion] Error al registrar:', err);
      consumedMlRef.current = prev;
      setConsumedMl(prev);
    }
  }, [personaId, selectedDay, isFutureDay]);

  const removeCup = useCallback(async () => {
    if (!selectedDay || isFutureDay) return;

    const prev = consumedMlRef.current;
    const newMl = Math.max(prev - ML_PER_CUP, 0);
    consumedMlRef.current = newMl;
    setConsumedMl(newMl);

    if (personaId === null) return;

    const botellasDia = newMl / ML_PER_CUP;

    try {
      const { data } = await nutricionService.registrarHidratacion({
        personaId,
        botellasDia,
        fecha: selectedDay.date,
      });
      setHidratacionId(data.id);
    } catch (err) {
      console.error('[Hidratacion] Error al registrar:', err);
      consumedMlRef.current = prev;
      setConsumedMl(prev);
    }
  }, [personaId, selectedDay, isFutureDay]);

  const toggleSupplement = useCallback((id: string) => {
    setSupplements((prev) =>
      prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s)),
    );
  }, []);

  const toggleWeekPicker = useCallback(() => {
    setShowWeekPicker((v) => !v);
  }, []);

  const supplementsDone = supplements.filter((s) => s.done).length;
  const hasPlan = weekPlans.length > 0;

  return {
    selectedDayIndex,
    selectedDay,
    dayLabel,
    isToday,
    summary,
    weekPlans,
    consumedMl,
    goalMl: MOCK_GOAL_ML,
    isFutureDay,
    supplements,
    supplementsDone,
    showWeekPicker,
    loading,
    error,
    prevDay,
    nextDay,
    selectDay,
    addCup,
    removeCup,
    toggleSupplement,
    toggleWeekPicker,
    hasPlan,
    aiPlan,
    personaId,
  };
}