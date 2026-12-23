import { z } from 'zod';

import { createWidget } from '../../shared/util-copilotkit/agent-tool';
import { HotelCard } from './hotel-card';

const hotelWidgetSchema = z.object({
  hotel: z.object({
    id: z.string().describe('Stable hotel id (e.g. "grand-palace").'),
    name: z.string().describe('Full hotel name including the city.'),
    stars: z.number().int().min(1).max(5).describe('Star rating from 1 to 5.'),
    imageUrl: z
      .string()
      .describe(
        'Hotel image URL copied verbatim from the hotel data (e.g. "/assets/hotels/grand-palace.svg"). Never invent or rewrite it.',
      ),
    city: z.string().describe('City the hotel is located in.'),
  }),
});

type HotelWidgetProps = Partial<z.infer<typeof hotelWidgetSchema>>;

function HotelWidget({ hotel }: HotelWidgetProps) {
  return hotel?.city ? <HotelCard hotel={hotel} /> : null;
}

export const hotelWidget = createWidget({
  name: 'hotelWidget',
  description: `
    Display card for a single hotel proposal (name, stars, image, city).
    Use this whenever the package planner proposes a hotel.
    This widget is read-only: no buttons, no selection, purely informative.
  `,
  parameters: hotelWidgetSchema,
  component: HotelWidget,
});
