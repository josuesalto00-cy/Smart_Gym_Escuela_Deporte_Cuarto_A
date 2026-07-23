import { forwardRef, useState } from 'react';
import { Coffee, UtensilsCrossed, Apple, GlassWater, Salad, type LucideIcon } from 'lucide-react';
import type { MealEntry } from '../../alimentacion.types';
import './MealCard.css';

const ICON_MAP: Record<string, LucideIcon> = {
  coffee: Coffee,
  utensils: UtensilsCrossed,
  apple: Apple,
  batido: GlassWater,
  ensalada: Salad,
};

interface MealCardProps {
  meal: MealEntry;
  isFuture: boolean;
}

const MealCard = forwardRef<HTMLDivElement, MealCardProps>(function MealCard(
  { meal, isFuture },
  ref,
) {
  const [imgError, setImgError] = useState(false);
  const showImage = meal.image && !imgError;
  const Icon = ICON_MAP[meal.icon] ?? UtensilsCrossed;

  return (
    <div
      ref={ref}
      className={`meal-card ${!meal.done && !isFuture ? 'meal-card--pending' : ''}`}
    >
      <div
        className={`meal-card-thumb ${meal.done ? 'meal-card-thumb--done' : 'meal-card-thumb--idle'}`}
      >
        {showImage ? (
          <img
            src={meal.image}
            alt={meal.title}
            className="meal-card-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="meal-card-icon"><Icon size={28} /></span>
        )}
      </div>
      <div className="meal-card-body">
        <div className="meal-card-top">
          <span className="meal-card-title">{meal.title}</span>
          <span className="meal-card-kcal">{meal.kcal} kcal</span>
        </div>
        <span className="meal-card-time">{meal.time}</span>
        <p className="meal-card-desc">{meal.description}</p>
        <span className="meal-card-portion">Porción: {meal.portion}</span>
        <div className="meal-card-badges">
          <span className="meal-badge meal-badge--protein">P {meal.protein}g</span>
          <span className="meal-badge meal-badge--carbs">C {meal.carbs}g</span>
          <span className="meal-badge meal-badge--fat">G {meal.fat}g</span>
          {!isFuture && (
            <span
              className={`meal-badge ${meal.done ? 'meal-badge--done' : 'meal-badge--pending'}`}
            >
              {meal.done ? 'Comido' : 'Pendiente'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
});

export default MealCard;
