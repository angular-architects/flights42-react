import { z } from 'zod';

import { config } from '../../shared/util-common/config';
import { fetchJson } from '../../shared/util-common/http';
import { queryClient } from '../../shared/util-common/query-client';
import type { Flight, Price } from './flight';

const REQUIRED = 'Enter a value!';
const MIN_DELAY = 15;
const ALLOWED_CITIES = ['Graz', 'Hamburg', 'Zürich'];

const cityField = z
  .string()
  .min(3, { message: 'Enter at least 3 characters!', abort: true });

export const flightSchema = z.object({
  id: z.number(),
  from: cityField.refine((city) => ALLOWED_CITIES.includes(city), {
    message: `Supported cities: ${ALLOWED_CITIES.join(', ')}`,
  }),
  to: z.string().min(1, REQUIRED),
  date: z.string().min(1, REQUIRED),
  delayed: z.boolean(),
});

export const advancedFlightSchema = z
  .object({
    id: z.number(),
    from: cityField
      .refine(isKnownAirport, 'Airport not found')
      .meta({ isCity: true }),
    to: z
      .string()
      .min(1, { message: REQUIRED, abort: true })
      .refine(hasFlights, 'No flights from this airport')
      .meta({ isCity: true }),
    date: z.string().min(1, 'Enter a valid date and time!'),
    delayed: z.boolean(),
    delay: z.number(),
    aircraft: z.object({
      type: z.string().min(1, REQUIRED),
      registration: z.string().min(1, REQUIRED),
    }),
    prices: z
      .array(
        z.object({
          flightClass: z.string().min(1, REQUIRED),
          amount: z.number(REQUIRED).min(0, 'Minimum amount: 0'),
        }),
      )
      .refine(hasUniqueClasses, 'There can only be one price per flight class'),
  })
  .refine((flight) => flight.from !== flight.to, {
    path: ['from'],
    message: 'Roundtrips are not supported!',
  })
  .refine((flight) => !flight.delayed || flight.delay >= MIN_DELAY, {
    path: ['delay'],
    message: `Minimum delay: ${MIN_DELAY}`,
  });

function hasUniqueClasses(prices: Price[]): boolean {
  const classes = new Set(prices.map((price) => price.flightClass));
  return classes.size === prices.length;
}

function isKnownAirport(city: string): Promise<boolean> {
  return queryClient.fetchQuery({
    queryKey: ['known-airport', city],
    queryFn: () => simulateServerCheck(city),
    staleTime: Infinity,
  });
}

function hasFlights(city: string): Promise<boolean> {
  return queryClient.fetchQuery({
    queryKey: ['has-flights', city],
    queryFn: async () => {
      const params = new URLSearchParams({ from: city });
      const flights = await fetchJson<Flight[]>(
        `${config.baseUrl}/flight?${params}`,
      );
      return flights.length > 0;
    },
    staleTime: Infinity,
  });
}

async function simulateServerCheck(city: string): Promise<boolean> {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return ALLOWED_CITIES.includes(city);
}
