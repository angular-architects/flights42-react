export interface FlightInfo {
  id: number;
  from: string;
  to: string;
  date: string;
  delay: number;
}

export interface Aircraft {
  type: string;
  registration: string;
}

export interface Price {
  flightClass: string;
  amount: number;
}

export interface Flight extends FlightInfo {
  delayed: boolean;
  aircraft: Aircraft;
  prices: Price[];
}

export function toFlightInfo(flight: Flight): FlightInfo {
  const { id, from, to, date, delay } = flight;
  return { id, from, to, date, delay };
}
