import type { FlightInfo } from '../data/flight';
import type { HotelInfo } from '../data/hotel';

export function sortHotelsByRoute(
  hotels: HotelInfo[],
  flights: FlightInfo[],
): HotelInfo[] {
  const cities = flights.map((flight) => flight.to);
  const rank = (hotel: HotelInfo) => {
    const index = cities.indexOf(hotel.city);
    return index === -1 ? cities.length : index;
  };
  return hotels.toSorted((a, b) => rank(a) - rank(b));
}
