import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { appSettings } from '../../../shared/util-common/app-settings';
import { useDebouncedCallback } from '../../../shared/util-common/use-debounced-callback';
import { flightsQuery } from '../../data/flight-client';
import {
  delayFirstFlight,
  type FlightFilter,
  useFlightStore,
} from '../../data/flight-store';
import { FlightResults } from './flight-results';

export function ReactiveFlightSearch() {
  const { filter, delayInMin, setFilter, delay } = useFlightStore();
  const { data = [], isFetching, refetch } = useQuery(flightsQuery(filter));
  const flights = delayFirstFlight(data, delayInMin);

  const { register, getValues } = useForm<FlightFilter>({ values: filter });
  const updateFilter = useDebouncedCallback(
    () => setFilter(getValues()),
    appSettings.debounceTimeMs,
  );

  return (
    <>
      <h1>Flight Search (Reactive)</h1>

      <form
        className="search-form"
        onSubmit={(event) => {
          event.preventDefault();
          void refetch();
        }}>
        <div className="search-field">
          <label htmlFor="from">From:</label>
          <input id="from" {...register('from', { onChange: updateFilter })} />
        </div>
        <div className="search-field">
          <label htmlFor="to">To:</label>
          <input id="to" {...register('to', { onChange: updateFilter })} />
        </div>
        <div className="btn-row">
          <button className="btn-primary" disabled={!filter.from || !filter.to}>
            Search
          </button>
          <button type="button" disabled={flights.length === 0} onClick={delay}>
            Delay
          </button>
        </div>
        <div className="muted">
          {filter.from} - {filter.to}
        </div>
        {isFetching && <div className="muted">Loading ...</div>}
      </form>

      <FlightResults flights={flights} />
    </>
  );
}
