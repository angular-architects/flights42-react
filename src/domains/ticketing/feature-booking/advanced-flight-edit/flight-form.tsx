import {
  useController,
  useFormContext,
  useFormState,
  useWatch,
} from 'react-hook-form';

import { DateControl } from '../../../shared/ui-common/date-control';
import { DelayStepper } from '../../../shared/ui-common/delay-stepper';
import { FieldError } from '../../../shared/ui-forms/field-error';
import { FieldMetaData } from '../../../shared/ui-forms/field-meta-data';
import { advancedFlightSchema } from '../../data/flight-schema';
import type { AdvancedFlightFormValues } from './advanced-flight-form-values';

const { shape } = advancedFlightSchema;

export function FlightForm() {
  const { control, register } = useFormContext<AdvancedFlightFormValues>();
  const { validatingFields } = useFormState({ control });
  const isDelayed = useWatch({ control, name: 'delayed' });
  const { field: date } = useController({ control, name: 'date' });
  const { field: delay } = useController({ control, name: 'delay' });

  return (
    <fieldset>
      <legend>Flight</legend>

      <div className="form-group">
        <label htmlFor="flight-id">ID</label>
        <input
          id="flight-id"
          type="number"
          readOnly
          {...register('id', { valueAsNumber: true })}
        />
      </div>

      <div className="form-group">
        <label htmlFor="flight-from">
          From <FieldMetaData schema={shape.from} />
        </label>
        <input id="flight-from" {...register('from', { deps: ['to'] })} />
        <FieldError control={control} name="from" />
        {validatingFields.from && (
          <div className="muted">Waiting for Async Validation Result...</div>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="flight-to">
          To <FieldMetaData schema={shape.to} />
        </label>
        <input id="flight-to" {...register('to', { deps: ['from'] })} />
        <FieldError control={control} name="to" />
      </div>

      <div className="form-group">
        <label>Date</label>
        <DateControl value={date.value} onChange={date.onChange} />
        <FieldError control={control} name="date" />
      </div>

      <div className="form-group">
        <label className="form-check-label">
          <input
            type="checkbox"
            {...register('delayed', { deps: ['delay'] })}
          />
          Delayed
        </label>
      </div>

      <div className="form-group">
        <label>Delay</label>
        <DelayStepper
          value={delay.value}
          disabled={!isDelayed}
          onChange={delay.onChange}
        />
        <FieldError control={control} name="delay" />
        {!isDelayed && <p>Disabled because not delayed</p>}
      </div>
    </fieldset>
  );
}
