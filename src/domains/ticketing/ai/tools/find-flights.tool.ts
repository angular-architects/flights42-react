import type { NavigateFunction } from 'react-router';
import { z } from 'zod';

import { createTool } from '../../../shared/util-copilotkit/agent-tool';
import { useFlightStore } from '../../data/flight-store';

export function createFindFlightsTool(navigate: NavigateFunction) {
  return createTool({
    name: 'findFlights',
    description: `
    Searches for flights and redirects the user to the result page where the found flights are shown.

    Remarks:
    - For the search parameters, airport codes are NOT used but the city name. First letter in upper case.
    - Do not announce this tool call before executing it. The UI already shows that the tool is running.
    - Do not render flights or flight lists in the chat after this tool: the user is taken to the booking flight-search route where results appear.
    - If needed, send at most one short text confirmation after the tool call has completed.
  `,
    parameters: z.object({
      from: z.string().describe('airport of departure'),
      to: z.string().describe('airport of destination'),
    }),
    handler: async ({ from, to }) => {
      useFlightStore.getState().setFilter({ from, to });
      await navigate('/ticketing/booking/flight-search');
      return { ok: true };
    },
  });
}
