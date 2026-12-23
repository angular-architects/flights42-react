import { z } from 'zod';

import { createTool } from '../../../../shared/util-copilotkit/agent-tool';
import { usePlanStore } from '../../plan/plan-store';

export function createRemovePlanStepTool() {
  return createTool({
    name: 'removePlanStep',
    description: `
      Removes a single step from the plan. Address the step by its stable "id" (look
      it up via getPlan if you only know its position).

      Example — user: "Drop the cancellation."
        (getPlan shows the cancel step has id "s-1c08")
        removePlanStep({ "id": "s-1c08" })
    `,
    parameters: z.object({
      id: z.string().describe('Stable id of the step to remove.'),
    }),
    handler: async ({ id }) => {
      usePlanStore.getState().removeStep(id);
      return { stepCount: usePlanStore.getState().steps.length };
    },
  });
}
