import { queryOptions } from '@tanstack/react-query';

import { config } from '../../shared/util-common/config';
import { fetchJson } from '../../shared/util-common/http';
import type { FlightInfo } from './flight';

export type BookingFailureCode =
  | 'ALREADY_BOOKED'
  | 'NOT_BOOKED'
  | 'NOT_FOUND'
  | 'LOAD_FAILED'
  | 'INVALID_RESULT'
  | 'USER_CANCELLED';

export type PaymentMethod = 'creditCard' | 'miles';

export type BookingResult =
  | {
      ok: true;
      result: string;
      flight: FlightInfo;
      paymentMethod?: PaymentMethod;
    }
  | { ok: false; result: string; code: BookingFailureCode };

interface BookingsResponse {
  flights: FlightInfo[];
}

export const bookingsQuery = queryOptions({
  queryKey: ['bookings'],
  queryFn: findBookings,
  meta: { errorMessage: 'Error loading tickets' },
});

export function bookFlight(flightId: number): Promise<BookingResult> {
  return changeBooking(flightId, 'POST');
}

export function cancelFlight(flightId: number): Promise<BookingResult> {
  return changeBooking(flightId, 'DELETE');
}

async function findBookings(): Promise<FlightInfo[]> {
  const url = `${config.aiServerUrl}/bookings`;
  const response = await fetchJson<BookingsResponse>(url);
  return response.flights;
}

async function changeBooking(
  flightId: number,
  method: 'POST' | 'DELETE',
): Promise<BookingResult> {
  const url = `${config.aiServerUrl}/bookings/${flightId}`;
  const response = await fetch(url, { method });
  return (await response.json()) as BookingResult;
}
