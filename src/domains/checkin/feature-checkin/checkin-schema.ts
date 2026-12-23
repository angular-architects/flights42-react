import { z } from 'zod';

const required = z.string().min(1, 'This field is required');

export const checkinSchema = z.object({
  ticketId: required,
  conditionsAccepted: z.boolean(),
  passenger: z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.string(),
    phoneNumber: required,
    passport: z.object({
      passportNumber: z.string(),
      issuedOn: z.string(),
      validUntil: z.string(),
      issuingAuthority: z.string(),
    }),
  }),
});
