import type { ReactNode } from 'react';

import type { Passenger } from '../data/passenger';

interface PassengerCardProps {
  item: Passenger;
  selected?: boolean;
  onSelectedChange: (selected: boolean) => void;
  children?: ReactNode;
}

export function PassengerCard({
  item,
  selected = false,
  onSelectedChange,
  children,
}: PassengerCardProps) {
  return (
    <div className={selected ? 'card selected' : 'card'}>
      <div className="card-header">
        <h2 className="card-title">
          {item.firstName} {item.name}
        </h2>
      </div>
      <div className="card-body">
        <p className="muted">Passenger-No.: #{item.id}</p>
        <p>Bonus Miles: {item.bonusMiles}</p>
        <p>Status: {item.passengerStatus}</p>
        <div className="card-actions">
          <button type="button" onClick={() => onSelectedChange(!selected)}>
            {selected ? 'Remove' : 'Select'}
          </button>
          {children}
        </div>
      </div>
    </div>
  );
}
