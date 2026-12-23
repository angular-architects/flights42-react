import type { NavigateFunction } from 'react-router';
import { z } from 'zod';

import { createTool } from '../../../shared/util-copilotkit/agent-tool';

export function createCheckInTool(navigate: NavigateFunction) {
  return createTool({
    name: 'checkIn',
    description: 'Routes to the check-in page for a booked flight.',
    parameters: z.object({
      flightId: z.number().describe('flightId of the flight to check in for'),
    }),
    followUp: false,
    handler: async ({ flightId }) => {
      await navigate(`/checkin?ticketId=${flightId}`);
      return { ok: true };
    },
  });
}
