import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { config } from '../../shared/util-common/config';
import { fetchJson, putJson } from '../../shared/util-common/http';
import type { Flight } from './flight';
import type { FlightFilter } from './flight-store';

export function flightsQuery(filter: FlightFilter) {
  return queryOptions({
    queryKey: ['flights', 'search', filter],
    queryFn: () => findFlights(filter),
    enabled: filter.from !== '' && filter.to !== '',
    placeholderData: keepPreviousData,
    meta: { errorMessage: 'Error loading flights' },
  });
}

export function flightQuery(id: number) {
  return queryOptions({
    queryKey: ['flights', 'detail', id],
    queryFn: () => findFlightById(id),
    meta: { errorMessage: 'Error loading flight' },
  });
}

export function saveFlight(flight: Flight): Promise<Flight> {
  return putJson(`${config.baseUrl}/flight/${flight.id}`, flight);
}

function findFlights({ from, to }: FlightFilter): Promise<Flight[]> {
  const params = new URLSearchParams({ from, to });
  return fetchJson(`${config.baseUrl}/flight?${params}`);
}

function findFlightById(id: number): Promise<Flight> {
  return fetchJson(`${config.baseUrl}/flight?id=${id}`);
}
