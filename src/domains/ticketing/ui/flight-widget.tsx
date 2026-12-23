import { Link } from 'react-router';
import { z } from 'zod';

import { createWidget } from '../../shared/util-copilotkit/agent-tool';
import { useFlightStore } from '../data/flight-store';
import { FlightCard } from './flight-card';

const flightWidgetSchema = z.object({
  flight: z.object({
    id: z.number().describe('The flight id'),
    from: z.string().describe('Departure city'),
    to: z.string().describe('Arrival city'),
    date: z.string().describe(
      `
        Full ISO date-time including the time, e.g. "2026-06-24T08:20:00.000Z".
        Copy it character-for-character from the flight data you received; a
        value without a time component is an error.
      `,
    ),
    delay: z.number().describe('Delay in minutes'),
  }),
  status: z.enum(['booked', 'other', 'none']).describe('Status of the flight'),
});

type FlightWidgetProps = Partial<z.infer<typeof flightWidgetSchema>>;

function FlightWidget({ flight, status = 'other' }: FlightWidgetProps) {
  const { basket, updateBasket } = useFlightStore();

  if (!flight?.id) {
    return null;
  }

  return (
    <FlightCard
      item={flight}
      selected={basket[flight.id]}
      onSelectedChange={
        status === 'other'
          ? (selected) => updateBasket(flight.id, selected)
          : undefined
      }>
      {status === 'booked' && (
        <Link className="btn" to={`/checkin?ticketId=${flight.id}`}>
          Check in
        </Link>
      )}
    </FlightCard>
  );
}

export const flightWidget = createWidget({
  name: 'flightWidget',
  description: `
    Interactive card displaying one concrete flight.
    Call this whenever users should see flights: booked flight lists, specific booked-flight confirmations (e.g. "Did I book Paris?"), or current search/working-set flights.
    For booked flights use status: "booked"; for search/current flights use status: "other".
    Use status: "none" for purely informational proposals (e.g. flight suggestions in a chat) that must NOT show any action button.
  `,
  parameters: flightWidgetSchema,
  component: FlightWidget,
});
