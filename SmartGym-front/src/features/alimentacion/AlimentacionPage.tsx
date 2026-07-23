import { useState, useEffect, useCallback } from 'react';
import './alimentacion-theme.css';
import { useAlimentacion } from './hooks/useAlimentacion';
import { useTopBar } from '../../contexts/TopBarContext';
import { useAuth } from '../../contexts/AuthContext';
import { MOCK_NUTRITIONIST } from './alimentacion.mock';
import WeekDayPicker from './components/WeekDayPicker/WeekDayPicker';
import DailyTimeline from './components/DailyTimeline/DailyTimeline';
import NutritionistCard from './components/NutritionistCard/NutritionistCard';
import HydrationTracker from './components/HydrationTracker/HydrationTracker';

import NutritionistSelectModal from './components/NutritionistSelectModal/NutritionistSelectModal';
import Modal from '../../components/ui/Modal';
import { iaService } from '../../services/iaService';
import type { AIPlanNutricional } from '../../services/iaService';
import { Sparkles, Loader2, Search } from 'lucide-react';
import './AlimentacionPage.css';

export default function AlimentacionPage() {
  const { setTitle } = useTopBar();
  const { user } = useAuth();

  useEffect(() => {
    setTitle('Alimentación', 'Plan activo');
  }, [setTitle]);

  const {
    selectedDayIndex,
    selectedDay,
    dayLabel,
    isToday,
    weekPlans,
    consumedMl,
    goalMl,
    showWeekPicker,
    prevDay,
    nextDay,
    selectDay,
    addCup,
    removeCup,
    isFutureDay,
    toggleWeekPicker,
    aiPlan,
    personaId,
  } = useAlimentacion();

  const [showNutritionistModal, setShowNutritionistModal] = useState(false);
  const [showGeneratedModal, setShowGeneratedModal] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<AIPlanNutricional | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [errorAI, setErrorAI] = useState<string | null>(null);
  const [loadingLlamar, setLoadingLlamar] = useState(false);
  const [errorLlamar, setErrorLlamar] = useState<string | null>(null);

  const handleGeneratePlan = useCallback(async () => {
    if (!user) return;
    setShowGeneratedModal(true);
    setLoadingAI(true);
    setErrorAI(null);
    setGeneratedPlan(null);
    setErrorLlamar(null);
    try {
      const { data } = await iaService.getPlanNutricion(user.id);
      setGeneratedPlan(data.plan_nutricional);
    } catch (err) {
      setErrorAI(err instanceof Error ? err.message : 'Error al generar el plan con IA');
    } finally {
      setLoadingAI(false);
    }
  }, [user]);

  const handleLlamar = useCallback(async () => {
    if (!personaId) return;
    setShowGeneratedModal(true);
    setLoadingLlamar(true);
    setErrorLlamar(null);
    setGeneratedPlan(null);
    setErrorAI(null);
    try {
      const { data } = await iaService.buscarPlanNutricion(personaId);
      const items = Array.isArray(data) ? data : [data];
      const plan = items.find((item) => item?.plan_nutricional)?.plan_nutricional ?? null;
      setGeneratedPlan(plan);
    } catch (err) {
      setErrorLlamar(err instanceof Error ? err.message : 'Error al obtener el plan con IA');
    } finally {
      setLoadingLlamar(false);
    }
  }, [personaId]);

  return (
    <div className="alimentacion-page">
      <div className="af-flow">
        <div className="top-row-parallel">
          <NutritionistCard
            className="area-nutritionist"
            data={MOCK_NUTRITIONIST}
            onScheduleClick={() => setShowNutritionistModal(true)}
          />
          <div className="hydration-buttons-col">
            <HydrationTracker
              className="area-hydration"
              consumedMl={consumedMl}
              goalMl={goalMl}
              onAddCup={addCup}
              onRemoveCup={removeCup}
              disabled={isFutureDay}
            />
            <div className="ia-buttons-group">
              <button className="ia-plan-btn" onClick={handleGeneratePlan} disabled={loadingAI}>
                {loadingAI ? <Loader2 size={16} className="ia-spin" /> : <Sparkles size={16} />}
                {loadingAI ? 'Generando plan...' : 'Generar Plan IA'}
              </button>
            <button className="llamar-btn" onClick={handleLlamar} disabled={loadingLlamar || !personaId}>
              {loadingLlamar ? <Loader2 size={16} className="ia-spin" /> : <Search size={16} />}
              {loadingLlamar ? 'Buscando...' : 'Buscar Plan Alimentación'}
            </button>
            </div>
          </div>
        </div>

        <div className="row-columns">
          <div className="col-center">
            <div className="area-daypicker">
              <button className="toggle-days-btn" onClick={toggleWeekPicker}>
                {showWeekPicker
                  ? 'Ocultar otros días'
                  : 'Ver otros días'}
              </button>
              {showWeekPicker && (
                <WeekDayPicker
                  days={weekPlans}
                  selectedIndex={selectedDayIndex}
                  onSelect={selectDay}
                />
              )}
            </div>

            <DailyTimeline
              className="area-timeline"
              meals={selectedDay?.meals ?? []}
              isToday={isToday}
              dayLabel={dayLabel}
            />
          </div>
        </div>

        {aiPlan && (
          <div className="ai-plan-inline">
            <div className="ai-plan-inline-header">
              <Sparkles size={18} />
              <h3>{aiPlan.titulo}</h3>
            </div>
            <p className="ai-plan-objetivo">{aiPlan.objetivo}</p>

            <div className="ai-plan-section">
              <h4>Principios Clave</h4>
              <ul className="ai-plan-principios">
                {aiPlan.principios_clave.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>

            <div className="ai-plan-section">
              <h4>Ejemplo de Día</h4>
              <div className="ai-plan-comidas">
                {Object.entries(aiPlan.ejemplo_dia_alimentacion).map(([momento, desc]) => (
                  <div key={momento} className="ai-plan-comida">
                    <span className="ai-plan-comida-momento">
                      {momento.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                    </span>
                    <p className="ai-plan-comida-desc">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="ai-plan-section">
              <h4>Justificación</h4>
              <p className="ai-plan-justificacion">{aiPlan.justificacion}</p>
            </div>
          </div>
        )}
      </div>

      <NutritionistSelectModal
        isOpen={showNutritionistModal}
        onClose={() => setShowNutritionistModal(false)}
        onConfirm={() => setShowNutritionistModal(false)}
      />

      <Modal
        isOpen={showGeneratedModal}
        onClose={() => { setShowGeneratedModal(false); setGeneratedPlan(null); setErrorAI(null); setErrorLlamar(null); }}
        title="Plan Nutricional IA"
        size="lg"
      >
        {loadingAI && (
          <div className="ai-plan-loading">
            <Loader2 size={32} className="ai-spin" />
            <p>Generando tu plan nutricional con IA...</p>
          </div>
        )}

        {loadingLlamar && (
          <div className="ai-plan-loading">
            <Loader2 size={32} className="ai-spin" />
            <p>Buscando tu plan nutricional...</p>
          </div>
        )}

        {errorAI && (
          <div className="ai-plan-error">
            <p>{errorAI}</p>
          </div>
        )}

        {errorLlamar && (
          <div className="ai-plan-error">
            <p>{errorLlamar}</p>
          </div>
        )}

        {generatedPlan && (
          <div className="ai-plan">
            <div className="ai-plan-header">
              <h3 className="ai-plan-title">{generatedPlan.titulo}</h3>
              <p className="ai-plan-objetivo">{generatedPlan.objetivo}</p>
            </div>

            <div className="ai-plan-section">
              <h4>Principios Clave</h4>
              <ul className="ai-plan-principios">
                {generatedPlan.principios_clave.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>

            <div className="ai-plan-section">
              <h4>Ejemplo de Día</h4>
              <div className="ai-plan-comidas">
                {Object.entries(generatedPlan.ejemplo_dia_alimentacion).map(([momento, desc]) => (
                  <div key={momento} className="ai-plan-comida">
                    <span className="ai-plan-comida-momento">
                      {momento.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                    </span>
                    <p className="ai-plan-comida-desc">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="ai-plan-section">
              <h4>Justificación</h4>
              <p className="ai-plan-justificacion">{generatedPlan.justificacion}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}