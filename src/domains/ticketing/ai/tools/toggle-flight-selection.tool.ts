import { z } from 'zod';

import { createTool } from '../../../shared/util-copilotkit/agent-tool';
import { useFlightStore } from '../../data/flight-store';

export function createToggleFlightSelectionTool() {
  return createTool({
    name: 'toggleFlightSelection',
    description:
      'Selects a flight or deselects it. Selected flights are added to the basket.',
    parameters: z.object({
      flightId: z.number().describe('id of flight to select or deselect'),
      selected: z
        .boolean()
        .describe('whether flight should be selected or deselected'),
    }),
    handler: async ({ flightId, selected }) => {
      useFlightStore.getState().updateBasket(flightId, selected);
      return { selected };
    },
  });
}
