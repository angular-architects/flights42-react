import { queryOptions } from '@tanstack/react-query';

import { config } from '../../shared/util-common/config';
import { fetchJson, putJson } from '../../shared/util-common/http';
import type { Passenger } from './passenger';
import type { PassengerFilter } from './passenger-store';

export function passengersQuery(filter: PassengerFilter) {
  return queryOptions({
    queryKey: ['passengers', 'search', filter],
    queryFn: () => findPassengers(filter),
    enabled: filter.name !== '' || filter.firstName !== '',
    meta: { errorMessage: 'Error loading passengers' },
  });
}

export function passengerQuery(id: number) {
  return queryOptions({
    queryKey: ['passengers', 'detail', id],
    queryFn: () => findPassengerById(id),
    meta: { errorMessage: 'Error loading passenger' },
  });
}

export function savePassenger(passenger: Passenger): Promise<Passenger> {
  return putJson(`${config.baseUrl}/passenger/${passenger.id}`, passenger);
}

function findPassengers(filter: PassengerFilter): Promise<Passenger[]> {
  const params = new URLSearchParams({ ...filter });
  return fetchJson(`${config.baseUrl}/passenger?${params}`);
}

function findPassengerById(id: number): Promise<Passenger> {
  return fetchJson(`${config.baseUrl}/passenger?id=${id}`);
}
