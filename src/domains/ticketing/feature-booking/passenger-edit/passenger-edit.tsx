import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useForm, useFormState } from 'react-hook-form';
import { useParams } from 'react-router';
import { toast } from 'sonner';

import { FieldError } from '../../../shared/ui-forms/field-error';
import { queryClient } from '../../../shared/util-common/query-client';
import type { Passenger } from '../../data/passenger';
import { passengerQuery, savePassenger } from '../../data/passenger-client';
import { passengerSchema } from '../../data/passenger-schema';

const knownStatuses = ['A', 'B', 'C', 'Bronze', 'Silver', 'Gold'];

export function PassengerEdit() {
  const id = Number(useParams().id);
  const { data: passenger } = useQuery(passengerQuery(id));

  return (
    <>
      <h1>Passenger Edit</h1>
      {passenger && (
        <PassengerEditForm key={passenger.id} passenger={passenger} />
      )}
    </>
  );
}

interface PassengerEditFormProps {
  passenger: Passenger;
}

function PassengerEditForm({ passenger }: PassengerEditFormProps) {
  const { register, control, handleSubmit } = useForm<Passenger>({
    resolver: zodResolver(passengerSchema),
    values: passenger,
    mode: 'onChange',
  });
  const { isValid } = useFormState({ control });

  const save = useMutation({
    mutationFn: savePassenger,
    onSuccess: (_saved, values) => {
      queryClient.setQueryData(passengerQuery(values.id).queryKey, values);
      toast.success('Passenger updated successfully');
    },
    onError: () => toast.error('Failed to update passenger'),
  });

  const statuses = new Set([...knownStatuses, passenger.passengerStatus]);

  return (
    <form onSubmit={handleSubmit((values) => save.mutate(values))}>
      <div>
        <label htmlFor="passenger-id">ID</label>
        <input
          id="passenger-id"
          type="number"
          readOnly
          {...register('id', { valueAsNumber: true })}
        />
      </div>
      <div>
        <label htmlFor="passenger-name">Name</label>
        <input id="passenger-name" {...register('name')} />
        <FieldError control={control} name="name" />
      </div>
      <div>
        <label htmlFor="passenger-first-name">First Name</label>
        <input id="passenger-first-name" {...register('firstName')} />
        <FieldError control={control} name="firstName" />
      </div>
      <div>
        <label htmlFor="passenger-bonus-miles">Bonus Miles</label>
        <input
          id="passenger-bonus-miles"
          type="number"
          {...register('bonusMiles', { valueAsNumber: true })}
        />
        <FieldError control={control} name="bonusMiles" />
      </div>
      <div>
        <label htmlFor="passenger-status">Passenger Status</label>
        <select id="passenger-status" {...register('passengerStatus')}>
          {[...statuses].map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </div>
      <div className="mt-40">
        <button disabled={!isValid || save.isPending}>Save</button>
      </div>
    </form>
  );
}
