import { z } from 'zod';

import { createTool } from '../../../shared/util-copilotkit/agent-tool';
import { useFlightStore } from '../../data/flight-store';

export function createGetCurrentBasketTool() {
  return createTool({
    name: 'getCurrentBasket',
    description:
      'Returns all selected flights as an object mapping flightIds to booleans.',
    parameters: z.object({}),
    handler: async () => useFlightStore.getState().basket,
  });
}
