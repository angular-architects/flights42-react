import type { z } from 'zod';

import type { advancedFlightSchema } from '../../data/flight-schema';

export type AdvancedFlightFormValues = z.infer<typeof advancedFlightSchema>;
