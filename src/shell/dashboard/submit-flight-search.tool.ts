import type { NavigateFunction } from 'react-router';
import { z } from 'zod';

import { createTool } from '../../domains/shared/util-copilotkit/agent-tool';
import { useFlightStore } from '../../domains/ticketing/data/flight-store';

export function createSubmitFlightSearchTool(navigate: NavigateFunction) {
  return createTool({
    name: 'submitFlightSearch',
    description: `
    Triggers a flight search from the dashboard flight-search tile.
    Updates the global flight filter and navigates the user to the booking flight-search page.
    Use city names with the first letter in upper case (no airport codes).
  `,
    parameters: z.object({
      from: z.string().describe('Departure city, e.g. "Graz".'),
      to: z.string().describe('Destination city, e.g. "Hamburg".'),
    }),
    followUp: false,
    handler: async ({ from, to }) => {
      useFlightStore.getState().setFilter({ from, to });
      await navigate('/ticketing/booking/flight-search');
      return { ok: true };
    },
  });
}
