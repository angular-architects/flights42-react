import type { Flight } from '../domains/ticketing/data/flight';

export function createTestFlight(id: number): Flight {
  return {
    id,
    from: 'Paris',
    to: 'London',
    date: '2030-01-01T10:00:00.000Z',
    delay: 0,
    delayed: false,
    aircraft: { type: 'A320', registration: 'OE-ABC' },
    prices: [],
  };
}
