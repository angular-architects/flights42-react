import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Link } from 'react-router';

import { bookingsQuery } from '../data/booking-client';
import { FlightCard } from '../ui/flight-card';

export function NextFlights() {
  const { data: tickets = [] } = useQuery(bookingsQuery);
  const [selected, setSelected] = useState<Record<number, boolean>>({});

  return (
    <>
      <h1>Your Next Flights</h1>

      <div className="card-stack">
        {tickets.map((ticket) => (
          <FlightCard
            key={ticket.id}
            item={ticket}
            selected={selected[ticket.id]}
            onSelectedChange={(isSelected) =>
              setSelected({ ...selected, [ticket.id]: isSelected })
            }>
            <Link className="btn" to={`/checkin?ticketId=${ticket.id}`}>
              Check-in
            </Link>
          </FlightCard>
        ))}
      </div>
    </>
  );
}
