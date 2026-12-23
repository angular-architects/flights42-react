import { z } from 'zod';

const nameField = z.string().min(2, 'Enter at least 2 characters!');

export const passengerSchema = z.object({
  id: z.number(),
  name: nameField,
  firstName: nameField,
  bonusMiles: z.number('Enter a number!'),
  passengerStatus: z.string(),
});
