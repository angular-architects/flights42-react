import {
  type Control,
  type FieldError as FormError,
  type FieldPath,
  type FieldValues,
  get,
  useFormState,
} from 'react-hook-form';

interface FieldErrorProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
}

export function FieldError<T extends FieldValues>({
  control,
  name,
}: FieldErrorProps<T>) {
  const { errors } = useFormState({ control, name });
  const error = get(errors, name) as FormError | undefined;
  const message = error?.message ?? error?.root?.message;

  if (!message) {
    return null;
  }
  return (
    <div className="error-msg" role="alert">
      {message}
    </div>
  );
}
