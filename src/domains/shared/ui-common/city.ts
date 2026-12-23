export interface CityNames {
  short: string;
  long: string;
}

const cities: Record<string, CityNames> = {
  Hamburg: { short: 'HAM', long: 'Hamburg Airport' },
  Graz: { short: 'GRZ', long: 'Graz Airport' },
  Paris: { short: 'CDG', long: 'Paris - Charles de Gaulle' },
};

export function formatCity(
  city: string,
  format: keyof CityNames = 'long',
): string {
  return cities[city]?.[format] ?? city;
}
