import { Link } from 'react-router';

import type { Flight } from '../../data/flight';
import { useFlightStore } from '../../data/flight-store';
import { FlightCard } from '../../ui/flight-card';

interface FlightResultsProps {
  flights: Flight[];
}

export function FlightResults({ flights }: FlightResultsProps) {
  const basket = useFlightStore((state) => state.basket);
  const updateBasket = useFlightStore((state) => state.updateBasket);

  return (
    <>
      <div className="card-stack">
        {flights.map((flight) => (
          <FlightCard
            key={flight.id}
            item={flight}
            selected={basket[flight.id]}
            onSelectedChange={(selected) => updateBasket(flight.id, selected)}>
            <Link className="btn" to={`../flight-edit/${flight.id}`}>
              Edit
            </Link>
          </FlightCard>
        ))}
      </div>
      <pre className="mt-40">{JSON.stringify(basket, null, 2)}</pre>
    </>
  );
}
