import type { Ref } from 'react';
import type { MealEntry } from '../../alimentacion.types';
import MealCard from '../MealCard/MealCard';
import './MealCategorySection.css';

interface MealCategorySectionProps {
  categoryName: string;
  meals: MealEntry[];
  isFuture: boolean;
  firstCardRef?: Ref<HTMLDivElement>;
}

export default function MealCategorySection({
  categoryName,
  meals,
  isFuture,
  firstCardRef,
}: MealCategorySectionProps) {
  const totalKcal = meals.reduce((sum, m) => sum + m.kcal, 0);

  return (
    <div className="meal-category">
      <div className="meal-category-header">
        <h3 className="meal-category-name">{categoryName}</h3>
        <span className="meal-category-kcal">{totalKcal} kcal</span>
      </div>
      <div className="meal-category-list">
        {meals.map((meal, i) => (
          <MealCard
            key={meal.id}
            ref={i === 0 ? firstCardRef : undefined}
            meal={meal}
            isFuture={isFuture}
          />
        ))}
      </div>
    </div>
  );
}
