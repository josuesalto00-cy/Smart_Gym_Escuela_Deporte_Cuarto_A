import './HydrationTracker.css';

const CUPS = 6;
const ML_PER_CUP = 250;

interface HydrationTrackerProps {
  className?: string;
  consumedMl: number;
  goalMl: number;
  onAddCup: () => void;
  onRemoveCup: () => void;
  disabled?: boolean;
}

export default function HydrationTracker({
  className,
  consumedMl,
  goalMl,
  onAddCup,
  onRemoveCup,
  disabled = false,
}: HydrationTrackerProps) {
  const cupsFilled = Math.floor(consumedMl / ML_PER_CUP);
  const pct = goalMl > 0 ? Math.round((consumedMl / goalMl) * 100) : 0;

  return (
    <div className={`hydration${className ? ` ${className}` : ''}`}>
      <div className="hydration-header">
        <h3 className="hydration-title">Hidratación</h3>
        <span className="hydration-counter">
          {consumedMl}/{goalMl} ml
        </span>
      </div>
      <div className="hydration-glasses">
        {Array.from({ length: CUPS }, (_, i) => (
          <button
            key={i}
            className={`hydration-glass ${i < cupsFilled ? 'hydration-glass--filled' : ''}`}
            onClick={i < cupsFilled ? onRemoveCup : onAddCup}
            disabled={disabled}
            aria-label={i < cupsFilled ? `Quitar ${ML_PER_CUP} ml` : `Agregar ${ML_PER_CUP} ml`}
          >
            <svg
              viewBox="0 0 24 24"
              width="28"
              height="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M8 2h8l-1 16H9L8 2z" />
              <path d="M7 18h10v2H7z" />
              {i < cupsFilled && (
                <rect
                  x="8.5"
                  y="8"
                  width="7"
                  height="9"
                  rx="1"
                  fill="currentColor"
                  opacity="0.3"
                />
              )}
            </svg>
          </button>
        ))}
      </div>
      <p className="hydration-pct">{pct}% del objetivo</p>
    </div>
  );
}