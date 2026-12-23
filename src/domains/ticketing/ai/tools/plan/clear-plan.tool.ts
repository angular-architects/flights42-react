import { z } from 'zod';

import { createTool } from '../../../../shared/util-copilotkit/agent-tool';
import { usePlanStore } from '../../plan/plan-store';

export function createClearPlanTool() {
  return createTool({
    name: 'clearPlan',
    description: `
      Removes all steps and resets the co-plan. Use when the user wants to start over.

      Example — user: "Forget all this, let's start over."
        clearPlan()
    `,
    parameters: z.object({}),
    handler: async () => {
      usePlanStore.getState().clear();
      return { cleared: true };
    },
  });
}
