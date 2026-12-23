import { createTestFlight } from '../../../testing/create-test-flight';
import { delayFirstFlight, useFlightStore } from './flight-store';

describe('flight store', () => {
  it('starts with an empty basket', () => {
    expect(useFlightStore.getState().basket).toEqual({});
  });

  it('remembers selected flights', () => {
    const { updateBasket } = useFlightStore.getState();

    updateBasket(3, true);
    updateBasket(4, false);

    expect(useFlightStore.getState().basket).toEqual({ 3: true, 4: false });
  });

  it('delays only the first flight', () => {
    const flights = [createTestFlight(1), createTestFlight(2)];

    const dates = delayFirstFlight(flights, 15).map((flight) => flight.date);

    expect(dates).toEqual([
      '2030-01-01T10:15:00.000Z',
      '2030-01-01T10:00:00.000Z',
    ]);
  });
});
