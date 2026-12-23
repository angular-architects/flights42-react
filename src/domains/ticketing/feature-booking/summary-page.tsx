import { useQuery } from '@tanstack/react-query';

import { flightsQuery } from '../data/flight-client';
import { useFlightStore } from '../data/flight-store';
import { passengersQuery } from '../data/passenger-client';
import { usePassengerStore } from '../data/passenger-store';
import { FlightCard } from '../ui/flight-card';
import { PassengerCard } from '../ui/passenger-card';

export function SummaryPage() {
  const flightStore = useFlightStore();
  const passengerStore = usePassengerStore();
  const { data: flights = [] } = useQuery(flightsQuery(flightStore.filter));
  const { data: passengers = [] } = useQuery(
    passengersQuery(passengerStore.filter),
  );

  const selectedFlights = flights.filter(({ id }) => flightStore.basket[id]);
  const selectedPassengers = passengers.filter(
    ({ id }) => passengerStore.selected[id],
  );

  return (
    <>
      <h1>Booking Summary</h1>

      <h2>Selected Flights</h2>
      {selectedFlights.length === 0 && <p>No flights selected</p>}
      <div className="card-stack">
        {selectedFlights.map((flight) => (
          <FlightCard
            key={flight.id}
            item={flight}
            selected
            onSelectedChange={(selected) =>
              flightStore.updateBasket(flight.id, selected)
            }
          />
        ))}
      </div>

      <h2 className="mt-40">Selected Passengers</h2>
      {selectedPassengers.length === 0 && <p>No passengers selected</p>}
      <div className="card-stack">
        {selectedPassengers.map((passenger) => (
          <PassengerCard
            key={passenger.id}
            item={passenger}
            selected
            onSelectedChange={(selected) =>
              passengerStore.updateSelected(passenger.id, selected)
            }
          />
        ))}
      </div>
    </>
  );
}
