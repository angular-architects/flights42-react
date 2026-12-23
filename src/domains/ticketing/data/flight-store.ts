import { create } from 'zustand';

import type { Flight } from './flight';

export interface FlightFilter {
  from: string;
  to: string;
}

interface FlightState {
  filter: FlightFilter;
  basket: Record<number, boolean>;
  delayInMin: number;
  setFilter: (filter: FlightFilter) => void;
  updateBasket: (flightId: number, selected: boolean) => void;
  delay: () => void;
}

export const useFlightStore = create<FlightState>()((set) => ({
  filter: { from: 'Graz', to: 'Hamburg' },
  basket: {},
  delayInMin: 0,
  setFilter: (filter) => set({ filter }),
  updateBasket: (flightId, selected) =>
    set((state) => ({ basket: { ...state.basket, [flightId]: selected } })),
  delay: () => set((state) => ({ delayInMin: state.delayInMin + 15 })),
}));

export function delayFirstFlight(flights: Flight[], minutes: number): Flight[] {
  return flights.map((flight, index) =>
    index === 0
      ? { ...flight, date: addMinutes(flight.date, minutes) }
      : flight,
  );
}

function addMinutes(date: string, minutes: number): string {
  return new Date(Date.parse(date) + minutes * 60_000).toISOString();
}
