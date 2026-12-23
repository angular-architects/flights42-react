import { z } from 'zod';

import { createTool } from '../../../../shared/util-copilotkit/agent-tool';
import { usePlanStore } from '../../plan/plan-store';

export function createMovePlanStepTool() {
  return createTool({
    name: 'movePlanStep',
    description: `
      Moves a single step to a new 1-based position in the plan, shifting the others.
      Address the step by its stable "id". Use this for "move step X up", "put it
      last", etc.

      Example — user: "Cancel first."
        (getPlan shows the cancel step has id "s-1c08")
        movePlanStep({ "id": "s-1c08", "toPosition": 1 })
    `,
    parameters: z.object({
      id: z.string().describe('Stable id of the step to move.'),
      toPosition: z
        .number()
        .int()
        .min(1)
        .describe('1-based target position the step should end up at.'),
    }),
    handler: async ({ id, toPosition }) => {
      usePlanStore.getState().moveStep(id, toPosition);
      return { moved: id, toPosition };
    },
  });
}
