import { Tooltip } from '../../../../components/ui';
import type { MealEntry } from '../../alimentacion.types';
import './DailyTimeline.css';

interface DailyTimelineProps {
  className?: string;
  meals: MealEntry[];
  isToday: boolean;
  dayLabel: string;
}

const HOUR_START = 6;
const HOUR_END = 22;
const RANGE = HOUR_END - HOUR_START;

function timeToPercent(time: string): number {
  const [h, m] = time.split(':').map(Number);
  const totalMinutes = h * 60 + m;
  const startMinutes = HOUR_START * 60;
  const endMinutes = HOUR_END * 60;
  return Math.max(0, Math.min(100, ((totalMinutes - startMinutes) / (endMinutes - startMinutes)) * 100));
}

function nowPercent(): number {
  const now = new Date();
  const totalMinutes = now.getHours() * 60 + now.getMinutes();
  const startMinutes = HOUR_START * 60;
  const endMinutes = HOUR_END * 60;
  return Math.max(0, Math.min(100, ((totalMinutes - startMinutes) / (endMinutes - startMinutes)) * 100));
}

const TICKS = [6, 8, 10, 12, 14, 16, 18, 20, 22];

export default function DailyTimeline({
  className,
  meals,
  isToday,
  dayLabel,
}: DailyTimelineProps) {
  return (
    <div className={`daily-timeline${className ? ` ${className}` : ''}`}>
      <h3 className="daily-timeline-title">
        Línea del día
        {!isToday && ` \u00B7 ${dayLabel}`}
      </h3>
      <div className="daily-timeline-bar">
        <div className="daily-timeline-track">
          {meals.map((meal) => {
            const left = timeToPercent(meal.time);
            return (
              <Tooltip
                key={meal.id}
                content={`${meal.title} \u00B7 ${meal.kcal} kcal`}
                position="top"
              >
                <span
                  className={`daily-timeline-dot ${meal.done ? 'daily-timeline-dot--done' : 'daily-timeline-dot--pending'}`}
                  style={{ left: `${left}%` }}
                />
              </Tooltip>
            );
          })}
          {isToday && (
            <span
              className="daily-timeline-now"
              style={{ left: `${nowPercent()}%` }}
            >
              <span className="daily-timeline-now-label">ahora</span>
            </span>
          )}
        </div>
        <div className="daily-timeline-ticks">
          {TICKS.map((h) => (
            <span
              key={h}
              className="daily-timeline-tick"
              style={{
                left: `${((h - HOUR_START) / RANGE) * 100}%`,
              }}
            >
              {h}:00
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
