import { useFieldArray, useFormContext } from 'react-hook-form';

import { FieldError } from '../../../shared/ui-forms/field-error';
import type { AdvancedFlightFormValues } from './advanced-flight-form-values';

export function PricesForm() {
  const { control, register } = useFormContext<AdvancedFlightFormValues>();
  const { fields, append } = useFieldArray({ control, name: 'prices' });

  return (
    <fieldset>
      <legend>Prices</legend>
      <FieldError control={control} name="prices" />
      <table>
        <thead>
          <tr>
            <th>Flight Class</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {fields.map((field, index) => (
            <tr key={field.id}>
              <td>
                <input
                  aria-label={`Flight class ${index + 1}`}
                  {...register(`prices.${index}.flightClass`, {
                    deps: ['prices'],
                  })}
                />
                <FieldError
                  control={control}
                  name={`prices.${index}.flightClass`}
                />
              </td>
              <td>
                <input
                  type="number"
                  step="any"
                  aria-label={`Amount ${index + 1}`}
                  {...register(`prices.${index}.amount`, {
                    valueAsNumber: true,
                  })}
                />
                <FieldError control={control} name={`prices.${index}.amount`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        type="button"
        onClick={() => append({ flightClass: '', amount: 0 })}>
        Add
      </button>
    </fieldset>
  );
}
