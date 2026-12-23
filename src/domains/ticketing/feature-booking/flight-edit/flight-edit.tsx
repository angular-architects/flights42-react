import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { useForm, useFormState } from 'react-hook-form';
import { Link, useParams } from 'react-router';
import type { z } from 'zod';

import { FieldError } from '../../../shared/ui-forms/field-error';
import { UnsavedChangesGuard } from '../../../shared/ui-forms/unsaved-changes-guard';
import { toLocalDateTimeString } from '../../../shared/util-common/date-utils';
import type { Flight } from '../../data/flight';
import { flightQuery } from '../../data/flight-client';
import { flightSchema } from '../../data/flight-schema';
import { useSaveFlight } from '../use-save-flight';

type FlightFormValues = z.infer<typeof flightSchema>;

export function FlightEdit() {
  const id = Number(useParams().id);
  const { data: flight } = useQuery(flightQuery(id));

  return (
    <>
      <h1>Flight Edit</h1>
      {flight && <FlightEditForm key={flight.id} flight={flight} />}
      <Link to={`../advanced-flight-edit/${id}`}>Show Details</Link>
    </>
  );
}

interface FlightEditFormProps {
  flight: Flight;
}

function FlightEditForm({ flight }: FlightEditFormProps) {
  const saveFlight = useSaveFlight();
  const { register, control, handleSubmit } = useForm<FlightFormValues>({
    resolver: zodResolver(flightSchema),
    values: { ...flight, date: toLocalDateTimeString(flight.date) },
    mode: 'onChange',
  });
  const { isDirty, isValid } = useFormState({ control });

  function save(values: FlightFormValues) {
    const date = new Date(values.date).toISOString();
    saveFlight.mutate({ ...flight, ...values, date });
  }

  return (
    <form onSubmit={handleSubmit(save)}>
      <div>
        <label htmlFor="flight-id">ID</label>
        <input
          id="flight-id"
          type="number"
          readOnly
          {...register('id', { valueAsNumber: true })}
        />
      </div>
      <div>
        <label htmlFor="flight-from">From</label>
        <input id="flight-from" {...register('from')} />
        <FieldError control={control} name="from" />
      </div>
      <div>
        <label htmlFor="flight-to">To</label>
        <input id="flight-to" {...register('to')} />
        <FieldError control={control} name="to" />
      </div>
      <div>
        <label htmlFor="flight-date">Date</label>
        <input
          id="flight-date"
          type="datetime-local"
          className="form-control"
          {...register('date')}
        />
        <FieldError control={control} name="date" />
      </div>
      <div>
        <label className="form-check-label">
          <input type="checkbox" {...register('delayed')} />
          Delayed
        </label>
      </div>
      <div className="mt-40">
        <button disabled={!isValid || saveFlight.isPending}>Save</button>
      </div>
      <UnsavedChangesGuard isDirty={isDirty} />
    </form>
  );
}
