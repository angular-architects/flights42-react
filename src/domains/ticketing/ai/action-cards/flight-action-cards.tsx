import { defineToolCallRenderer } from '@copilotkit/react-core';
import { z } from 'zod';

import { bookFlight, cancelFlight } from '../../data/booking-client';
import { FlightActionCard } from './flight-action-card';
import { parseBookingResult } from './parse-booking-result';

const flightActionSchema = z.object({ flightId: z.number() });

export const bookFlightActionCard = defineToolCallRenderer({
  name: 'bookFlightTool',
  args: flightActionSchema,
  render: ({ args, status, result }) => (
    <FlightActionCard
      title="Book Flight"
      flightId={args.flightId}
      isComplete={status === 'complete'}
      result={parseBookingResult(result)}
      undoAction={cancelFlight}
    />
  ),
});

export const cancelFlightActionCard = defineToolCallRenderer({
  name: 'cancelFlightTool',
  args: flightActionSchema,
  render: ({ args, status, result }) => (
    <FlightActionCard
      title="Cancel Flight"
      flightId={args.flightId}
      isComplete={status === 'complete'}
      result={parseBookingResult(result)}
      undoAction={bookFlight}
    />
  ),
});
