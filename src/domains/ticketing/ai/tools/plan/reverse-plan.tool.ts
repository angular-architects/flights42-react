import { z } from 'zod';

import { createTool } from '../../../../shared/util-copilotkit/agent-tool';
import { usePlanStore } from '../../plan/plan-store';

export function createReversePlanTool() {
  return createTool({
    name: 'reversePlan',
    description: `
      Reverses the order of ALL steps in the plan (the first step becomes the last,
      and so on). Use this when the user wants the whole plan flipped, e.g. "do it
      the other way round", "reverse the order". For swapping just two steps use
      swapPlanSteps instead.

      Example — user: "Reverse the order of the steps."
        reversePlan()
    `,
    parameters: z.object({}),
    handler: async () => {
      usePlanStore.getState().reverse();
      return { stepCount: usePlanStore.getState().steps.length };
    },
  });
}
