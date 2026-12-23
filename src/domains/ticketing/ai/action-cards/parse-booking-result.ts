import type { BookingResult } from '../../data/booking-client';

export function parseBookingResult(
  text: string | undefined,
): BookingResult | undefined {
  if (text === undefined) {
    return undefined;
  }
  try {
    const result = JSON.parse(text) as BookingResult;
    return typeof result.ok === 'boolean' ? result : undefined;
  } catch {
    return { ok: false, result: text, code: 'INVALID_RESULT' };
  }
}
