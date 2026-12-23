import { useQuery } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';

import { queryClient } from '../../../shared/util-common/query-client';
import { flightsQuery } from '../../data/flight-client';
import {
  delayFirstFlight,
  type FlightFilter,
  useFlightStore,
} from '../../data/flight-store';
import { FlightResults } from './flight-results';

export function FlightSearch() {
  const { filter, delayInMin, setFilter, delay } = useFlightStore();
  const { data = [], isFetching } = useQuery(flightsQuery(filter));
  const flights = delayFirstFlight(data, delayInMin);

  const { register, control, handleSubmit } = useForm<FlightFilter>({
    values: filter,
  });
  const { from, to } = useWatch({ control });

  function search(newFilter: FlightFilter) {
    setFilter(newFilter);
    void queryClient.prefetchQuery(flightsQuery(newFilter));
  }

  return (
    <>
      <h1>Flight Search</h1>

      <form className="search-form" onSubmit={handleSubmit(search)}>
        <div className="search-field">
          <label htmlFor="from">From:</label>
          <input id="from" {...register('from')} />
        </div>
        <div className="search-field">
          <label htmlFor="to">To:</label>
          <input id="to" {...register('to')} />
        </div>
        <div className="btn-row">
          <button className="btn-primary" disabled={!from || !to}>
            Search
          </button>
          <button type="button" onClick={delay}>
            Delay
          </button>
        </div>
        <div className="muted">
          {from} - {to}
        </div>
        {isFetching && <div className="muted">Loading ...</div>}
      </form>

      <FlightResults flights={flights} />
    </>
  );
}
