import { z } from 'zod';

export const travelRequestSchema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  duration: z.string(),
  preferences: z.string(),
});

export type TravelRequest = z.infer<typeof travelRequestSchema>;

export const initialTravelRequest: TravelRequest = {
  from: 'Graz',
  to: 'Rome',
  duration: '3',
  preferences: '',
};
