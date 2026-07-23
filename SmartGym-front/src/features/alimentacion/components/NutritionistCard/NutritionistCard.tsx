import { Button } from '../../../../components/ui';
import { Apple } from 'lucide-react';
import type { NutritionistData } from '../../alimentacion.types';
import './NutritionistCard.css';

interface NutritionistCardProps {
  className?: string;
  data: NutritionistData;
  onScheduleClick: () => void;
}

export default function NutritionistCard({
  className,
  data,
  onScheduleClick,
}: NutritionistCardProps) {
  return (
    <div className={`nutritionist-card${className ? ` ${className}` : ''}`}>
      <h3 className="nutritionist-card-title">Nutricionista</h3>
      <div className="nutritionist-card-icon">
        <Apple size={40} />
      </div>
      <div className="nutritionist-card-schedule">
        {data.scheduleBlocks.map((block, i) => (
          <div key={i} className="nutritionist-card-block">
            <span className="nutritionist-card-block-day">{block.day}</span>
            <span className="nutritionist-card-block-hours">{block.hours}</span>
          </div>
        ))}
      </div>
      <div className="nutritionist-card-cta">
        <Button
          variant="primary"
          fullWidth
          onClick={onScheduleClick}
        >
          Agendar cita
        </Button>
      </div>
    </div>
  );
}
