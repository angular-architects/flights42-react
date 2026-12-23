import type { ReactNode } from 'react';

import { formatCity } from '../../shared/ui-common/city';
import type { Luggage } from '../data/luggage';

interface LuggageCardProps {
  item: Luggage;
  selected?: boolean;
  onSelectedChange: (selected: boolean) => void;
  children?: ReactNode;
  footer?: ReactNode;
}

export function LuggageCard({
  item,
  selected = false,
  onSelectedChange,
  children,
  footer = 'All rights reserved.',
}: LuggageCardProps) {
  return (
    <div className={selected ? 'card selected' : 'card'}>
      <div className="card-header">
        <h2 className="card-title">Luggage #{item.id}</h2>
      </div>
      <div className="card-body">
        <p>Weight: {item.weight} kg</p>
        <p>Destination: {formatCity(item.destination, 'short')}</p>
        <p className="muted">Status: {item.status}</p>
        {children}
        <div className="card-actions">
          <button type="button" onClick={() => onSelectedChange(!selected)}>
            {selected ? 'Remove' : 'Select'}
          </button>
        </div>
        <p className="muted">{footer}</p>
      </div>
    </div>
  );
}
