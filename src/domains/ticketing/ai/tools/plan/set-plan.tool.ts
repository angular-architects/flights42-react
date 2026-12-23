import { z } from 'zod';

import { createTool } from '../../../../shared/util-copilotkit/agent-tool';
import { planStepSpecSchema } from '../../plan/plan-model';
import { usePlanStore } from '../../plan/plan-store';

export function createSetPlanTool() {
  return createTool({
    name: 'setPlan',
    description: `
      Creates or replaces the WHOLE co-plan at once. Use this only to draft the
      initial plan, or when the user asks for a fundamentally different plan. For
      incremental changes (add/remove/reorder/swap a single step) use the dedicated
      step tools instead of rewriting everything.

      Example — user: "Rebook flight 390 for 391."
        setPlan({
          "title": "Rebook Paris trip",
          "steps": [
            { "action": "book",   "flightId": 391, "description": "Book replacement flight 391" },
            { "action": "cancel", "flightId": 390, "description": "Cancel existing flight 390" }
          ]
        })
    `,
    parameters: z.object({
      title: z
        .string()
        .optional()
        .describe('Short title for the plan, e.g. "Rebook Paris trip".'),
      steps: z
        .array(planStepSpecSchema)
        .describe('Ordered steps; the array order IS the execution order.'),
    }),
    handler: async (args) => {
      usePlanStore.getState().setPlan(args);
      return { stepCount: args.steps.length };
    },
  });
}
