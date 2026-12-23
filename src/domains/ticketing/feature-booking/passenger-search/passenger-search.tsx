import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';

import { queryClient } from '../../../shared/util-common/query-client';
import { passengersQuery } from '../../data/passenger-client';
import {
  type PassengerFilter,
  usePassengerStore,
} from '../../data/passenger-store';
import { PassengerCard } from '../../ui/passenger-card';

export function PassengerSearch() {
  const { filter, selected, setFilter, updateSelected } = usePassengerStore();
  const { data: passengers = [] } = useQuery(passengersQuery(filter));
  const { register, handleSubmit } = useForm<PassengerFilter>({
    values: filter,
  });

  function search(newFilter: PassengerFilter) {
    setFilter(newFilter);
    void queryClient.prefetchQuery(passengersQuery(newFilter));
  }

  return (
    <>
      <h1>Passenger Search</h1>

      <form className="search-form" onSubmit={handleSubmit(search)}>
        <div className="search-field">
          <label htmlFor="name">Name:</label>
          <input id="name" {...register('name')} />
        </div>
        <div className="search-field">
          <label htmlFor="firstName">First Name:</label>
          <input id="firstName" {...register('firstName')} />
        </div>
        <div>
          <button className="btn-primary">Search</button>
        </div>
      </form>

      <div className="card-stack">
        {passengers.map((passenger) => (
          <PassengerCard
            key={passenger.id}
            item={passenger}
            selected={selected[passenger.id]}
            onSelectedChange={(isSelected) =>
              updateSelected(passenger.id, isSelected)
            }>
            <Link className="btn" to={`../passenger-edit/${passenger.id}`}>
              Edit
            </Link>
          </PassengerCard>
        ))}
      </div>
      <pre className="mt-40">{JSON.stringify(selected, null, 2)}</pre>
    </>
  );
}
