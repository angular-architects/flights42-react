import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { FormProvider, useForm } from 'react-hook-form';
import { Link, useParams } from 'react-router';
import { toast } from 'sonner';

import type { Flight } from '../../data/flight';
import { flightQuery } from '../../data/flight-client';
import { advancedFlightSchema } from '../../data/flight-schema';
import { useSaveFlight } from '../use-save-flight';
import type { AdvancedFlightFormValues } from './advanced-flight-form-values';
import { AircraftForm } from './aircraft-form';
import { FlightForm } from './flight-form';
import { PricesForm } from './prices-form';

export function AdvancedFlightEdit() {
  const id = Number(useParams().id);
  const { data: flight } = useQuery(flightQuery(id));

  return (
    <>
      <h1>Flight Edit</h1>
      {flight && <AdvancedFlightEditForm key={flight.id} flight={flight} />}
      <Link to={`../flight-edit/${id}`}>Hide Details</Link>
    </>
  );
}

interface AdvancedFlightEditFormProps {
  flight: Flight;
}

function AdvancedFlightEditForm({ flight }: AdvancedFlightEditFormProps) {
  const saveFlight = useSaveFlight();
  const form = useForm<AdvancedFlightFormValues>({
    resolver: zodResolver(advancedFlightSchema),
    values: flight,
    mode: 'onChange',
  });

  const submit = form.handleSubmit(
    (values) => saveFlight.mutate(values),
    () => toast.error('Please correct the validation errors'),
  );

  return (
    <FormProvider {...form}>
      <form onSubmit={submit}>
        <FlightForm />
        <PricesForm />
        <AircraftForm />
        <div className="mt-40">
          <button>Save</button>
        </div>
        {saveFlight.isPending && <p>Saving ...</p>}
      </form>
    </FormProvider>
  );
}
