import { useFormContext } from 'react-hook-form';

import { FieldError } from '../../../shared/ui-forms/field-error';
import type { AdvancedFlightFormValues } from './advanced-flight-form-values';

export function AircraftForm() {
  const { control, register } = useFormContext<AdvancedFlightFormValues>();

  return (
    <fieldset>
      <legend>Aircraft</legend>
      <div className="form-group">
        <label htmlFor="aircraft-type">Type:</label>
        <input id="aircraft-type" {...register('aircraft.type')} />
        <FieldError control={control} name="aircraft.type" />
      </div>
      <div className="form-group">
        <label htmlFor="aircraft-registration">Registration:</label>
        <input
          id="aircraft-registration"
          {...register('aircraft.registration')}
        />
        <FieldError control={control} name="aircraft.registration" />
      </div>
    </fieldset>
  );
}
