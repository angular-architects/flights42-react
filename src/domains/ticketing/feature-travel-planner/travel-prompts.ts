import { addDays, format } from 'date-fns';

import type { TravelRequest } from './travel-request';

const DAYS_UNTIL_DEPARTURE = 10;
const DATE_FORMAT = 'yyyy-MM-dd';

export function buildPlannerPrompt(request: TravelRequest): string {
  const days = Number(request.duration);
  const nights = days - 1;
  const outbound = addDays(new Date(), DAYS_UNTIL_DEPARTURE);
  const inbound = addDays(outbound, nights);
  const dayUnit = days === 1 ? 'day' : 'days';
  const nightUnit = nights === 1 ? 'night' : 'nights';

  const prompt = `
    Please plan a package tour from ${request.from} to ${request.to}.
    The outbound flight is on ${format(outbound, DATE_FORMAT)} and the final return flight is on
    ${format(inbound, DATE_FORMAT)} (${days} ${dayUnit}, ${nights} ${nightUnit}).
  `.trim();

  const preferences = request.preferences.trim();
  if (!preferences) {
    return prompt;
  }
  return `${prompt}
    Traveler preferences: ${preferences}.`;
}

export function buildRefinementPreamble(preferences: string): string {
  return `
    For context, the traveler's original preferences for this trip are:
    "${preferences.trim()}". Keep honoring them while refining the plan unless I
    explicitly ask to change them.
  `.trim();
}
