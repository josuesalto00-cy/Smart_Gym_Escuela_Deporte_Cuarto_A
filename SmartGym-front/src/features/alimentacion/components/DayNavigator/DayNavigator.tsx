import './DayNavigator.css';

interface DayNavigatorProps {
  label: string;
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}

export default function DayNavigator({
  label,
  onPrev,
  onNext,
  canGoPrev,
  canGoNext,
}: DayNavigatorProps) {
  return (
    <div className="day-navigator">
      <button
        className="day-navigator-btn"
        onClick={onPrev}
        disabled={!canGoPrev}
        aria-label="Día anterior"
      >
        ‹
      </button>
      <span className="day-navigator-label">{label}</span>
      <button
        className="day-navigator-btn"
        onClick={onNext}
        disabled={!canGoNext}
        aria-label="Siguiente día"
      >
        ›
      </button>
    </div>
  );
}
