import { format, isValid, parseISO } from 'date-fns';

export function toLocalDateTimeString(isoString: string): string {
  const date = parseISO(isoString);
  return isValid(date) ? format(date, "yyyy-MM-dd'T'HH:mm") : '';
}

export function formatDateTime(value: string): string {
  const date = new Date(value);
  return isValid(date) ? format(date, 'dd.MM.yyyy HH:mm') : value;
}
