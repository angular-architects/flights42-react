import type { ReactNode } from 'react';

import { formatDateTime } from '../../shared/util-common/date-utils';
import type { FlightInfo } from '../data/flight';

interface FlightCardProps {
  item: FlightInfo;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  children?: ReactNode;
}

export function FlightCard({
  item,
  selected = false,
  onSelectedChange,
  children,
}: FlightCardProps) {
  return (
    <div className={selected ? 'card selected' : 'card'}>
      <div className="card-header">
        <h2 className="card-title">
          {item.from} - {item.to}
        </h2>
      </div>
      <div className="card-body">
        <p className="muted">Flight-No.: #{item.id}</p>
        <p className="small">Date: {formatDateTime(item.date)}</p>
        <p className="muted">Delay: {item.delay} min</p>
        <div className="card-actions">
          {onSelectedChange && (
            <button type="button" onClick={() => onSelectedChange(!selected)}>
              {selected ? 'Remove' : 'Select'}
            </button>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
