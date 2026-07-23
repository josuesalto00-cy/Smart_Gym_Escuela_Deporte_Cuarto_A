import type { DayPlan } from '../../alimentacion.types';
import './WeekDayPicker.css';

interface WeekDayPickerProps {
  days: DayPlan[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function WeekDayPicker({
  days,
  selectedIndex,
  onSelect,
}: WeekDayPickerProps) {
  return (
    <div className="week-day-picker">
      {days.map((day, i) => {
        const dayTotal = day.meals.reduce((s, m) => s + m.kcal, 0);
        const isSelected = i === selectedIndex;
        const isToday = day.meals.some(
          () => new Date(`${day.date}T12:00:00`).toDateString() === new Date().toDateString(),
        );
        return (
          <button
            key={day.date}
            className={`week-day-pill ${isSelected ? 'week-day-pill--active' : ''}`}
            onClick={() => onSelect(i)}
          >
            <span className="week-day-pill-name">
              {day.dayOfWeek.slice(0, 3)}
            </span>
            <span className="week-day-pill-kcal">{dayTotal}</span>
            {isToday && <span className="week-day-pill-today">HOY</span>}
          </button>
        );
      })}
    </div>
  );
}
