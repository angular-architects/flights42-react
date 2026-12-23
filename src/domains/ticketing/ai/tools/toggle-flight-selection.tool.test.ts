import { useFlightStore } from '../../data/flight-store';
import { createGetCurrentBasketTool } from './get-current-basket.tool';
import { createToggleFlightSelectionTool } from './toggle-flight-selection.tool';

type Handler = (args: object) => Promise<unknown>;

const toggleFlightSelection = createToggleFlightSelectionTool()
  .handler as Handler;
const getCurrentBasket = createGetCurrentBasketTool().handler as Handler;

describe('toggleFlightSelection', () => {
  it('selects a flight and reports the new state', async () => {
    const result = await toggleFlightSelection({ flightId: 3, selected: true });

    expect(result).toEqual({ selected: true });
    expect(useFlightStore.getState().basket[3]).toBe(true);
  });

  it('deselects a flight', async () => {
    useFlightStore.setState({ basket: { 3: true } });

    await toggleFlightSelection({ flightId: 3, selected: false });

    expect(useFlightStore.getState().basket[3]).toBe(false);
  });

  it('shares the basket with getCurrentBasket', async () => {
    await toggleFlightSelection({ flightId: 42, selected: true });

    expect(await getCurrentBasket({})).toEqual({ 42: true });
  });
});
