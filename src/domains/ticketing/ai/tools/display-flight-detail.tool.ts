import type { NavigateFunction } from 'react-router';
import { z } from 'zod';

import { createTool } from '../../../shared/util-copilotkit/agent-tool';

export function createDisplayFlightDetailTool(navigate: NavigateFunction) {
  return createTool({
    name: 'displayFlightDetail',
    description:
      'Routes to the detail of a flight. This detail view can be used to edit the flight.',
    parameters: z.object({
      flightId: z.number().describe('flightId of the flight to display'),
    }),
    handler: async ({ flightId }) => {
      await navigate(`/ticketing/booking/flight-edit/${flightId}`);
      return { ok: true };
    },
  });
}
