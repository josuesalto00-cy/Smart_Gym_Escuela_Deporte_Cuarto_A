import './NutritionSummary.css';

interface MacroAmount {
  current: number;
  goal: number;
}

interface NutritionSummaryProps {
  className?: string;
  consumedKcal: number;
  goalKcal: number;
  macros: {
    protein: MacroAmount;
    carbs: MacroAmount;
    fat: MacroAmount;
  };
}

function MacroBar({
  label,
  variant,
  current,
  goal,
}: {
  label: string;
  variant: 'protein' | 'carbs' | 'fat';
  current: number;
  goal: number;
}) {
  const pct = goal > 0 ? Math.min((current / goal) * 100, 100) : 0;
  return (
    <div className="macro-bar">
      <div className="macro-bar-header">
        <span className="macro-bar-label">{label}</span>
        <span className={`macro-bar-value macro-bar-value--${variant}`}>
          {current}
          <span className="macro-bar-goal"> / {goal}g</span>
        </span>
      </div>
      <div className="macro-bar-track">
        <div
          className={`macro-bar-fill macro-bar-fill--${variant}`}
          style={{ '--bar-pct': `${pct}%` } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

export default function NutritionSummary({
  className,
  consumedKcal,
  goalKcal,
  macros,
}: NutritionSummaryProps) {
  const radius = 54;
  const stroke = 10;
  const circumference = 2 * Math.PI * radius;
  const pct = goalKcal > 0 ? Math.min((consumedKcal / goalKcal) * 100, 100) : 0;
  const dashoffset = circumference * (1 - pct / 100);

  return (
    <div className={`nutrition-summary${className ? ` ${className}` : ''}`}>
      <div className="nutrition-summary-ring">
        <svg width="140" height="140">
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="var(--panel)"
            strokeWidth={stroke}
          />
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="var(--red)"
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
            strokeLinecap="round"
            className="nutrition-summary-ring-arc"
          />
        </svg>
        <div className="nutrition-summary-ring-center">
          <span className="nutrition-summary-kcal">{consumedKcal}</span>
          <span className="nutrition-summary-kcal-label">
            / {goalKcal} kcal
          </span>
        </div>
      </div>
      <div className="nutrition-summary-macros">
        <MacroBar
          label="Proteína"
          variant="protein"
          current={macros.protein.current}
          goal={macros.protein.goal}
        />
        <MacroBar
          label="Carbos"
          variant="carbs"
          current={macros.carbs.current}
          goal={macros.carbs.goal}
        />
        <MacroBar
          label="Grasas"
          variant="fat"
          current={macros.fat.current}
          goal={macros.fat.goal}
        />
      </div>
    </div>
  );
}
