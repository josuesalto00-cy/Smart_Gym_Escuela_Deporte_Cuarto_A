import type { Supplement } from '../../alimentacion.types';
import './SupplementChecklist.css';

interface SupplementChecklistProps {
  className?: string;
  items: Supplement[];
  completedCount: number;
  onToggle: (id: string) => void;
}

export default function SupplementChecklist({
  className,
  items,
  completedCount,
  onToggle,
}: SupplementChecklistProps) {
  return (
    <div className={`supplements${className ? ` ${className}` : ''}`}>
      <div className="supplements-header">
        <h3 className="supplements-title">Suplementos</h3>
        <span className="supplements-counter">
          {completedCount}/{items.length}
        </span>
      </div>
      <ul className="supplements-list">
        {items.map((item) => (
          <li key={item.id} className="supplements-item">
            <button
              className={`supplements-check ${item.done ? 'supplements-check--done' : ''}`}
              onClick={() => onToggle(item.id)}
              aria-label={item.done ? 'Marcar como pendiente' : 'Marcar como tomado'}
            >
              {item.done && (
                <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
                  <path
                    d="M2.5 6l2.5 2.5 4.5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
            <div className="supplements-item-info">
              <span className="supplements-item-name">
                {item.name}
                <span className="supplements-item-dose"> {item.dose}</span>
              </span>
            </div>
            <span className="supplements-item-time">{item.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
