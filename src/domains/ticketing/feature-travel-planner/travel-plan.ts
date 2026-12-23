import type { Message } from '@ag-ui/client';

import {
  collectToolCalls,
  getArgument,
} from '../../shared/util-copilotkit/tool-calls';
import type { FlightInfo } from '../data/flight';
import type { HotelInfo } from '../data/hotel';
import { sortHotelsByRoute } from './sort-hotels-by-route';

export interface TravelPlan {
  summary: string;
  flights: FlightInfo[];
  hotels: HotelInfo[];
}

export const initialTravelPlan: TravelPlan = {
  summary: '',
  flights: [],
  hotels: [],
};

export function extractTravelPlan(
  messages: readonly Message[],
): TravelPlan | undefined {
  const toolCalls = collectToolCalls(messages);

  function collect<T>(widgetName: string, propName: string): T[] {
    return toolCalls
      .filter((toolCall) => toolCall.name === widgetName)
      .map((toolCall) => getArgument(toolCall, propName) as T)
      .filter(Boolean);
  }

  const [summary = ''] = collect<string>('messageWidget', 'text');
  const flights = collect<FlightInfo>('flightWidget', 'flight');
  const hotels = collect<HotelInfo>('hotelWidget', 'hotel');

  if (flights.length === 0 && hotels.length === 0) {
    return undefined;
  }
  return { summary, flights, hotels: sortHotelsByRoute(hotels, flights) };
}
