import { useRenderTool } from '@copilotkit/react-core';
import { z } from 'zod';

import { bookFlight, cancelFlight } from '../../data/booking-client';
import { TICKETING_AGENT } from '../agent-ids';
import { FlightActionCard } from './flight-action-card';
import { parseBookingResult } from './parse-booking-result';

const flightActionSchema = z.object({ flightId: z.number() });

export function useFlightActionCards() {
  useRenderTool({
    name: 'bookFlightTool',
    agentId: TICKETING_AGENT,
    parameters: flightActionSchema,
    render: ({ parameters, status, result }) => (
      <FlightActionCard
        title="Book Flight"
        flightId={parameters.flightId}
        isComplete={status === 'complete'}
        result={parseBookingResult(result)}
        undoAction={cancelFlight}
      />
    ),
  });

  useRenderTool({
    name: 'cancelFlightTool',
    agentId: TICKETING_AGENT,
    parameters: flightActionSchema,
    render: ({ parameters, status, result }) => (
      <FlightActionCard
        title="Cancel Flight"
        flightId={parameters.flightId}
        isComplete={status === 'complete'}
        result={parseBookingResult(result)}
        undoAction={bookFlight}
      />
    ),
  });
}
