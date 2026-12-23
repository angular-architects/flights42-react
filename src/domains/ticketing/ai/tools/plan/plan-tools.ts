import { createAddPlanStepTool } from './add-plan-step.tool';
import { createClearPlanTool } from './clear-plan.tool';
import { createGetPlanTool } from './get-plan.tool';
import { createMovePlanStepTool } from './move-plan-step.tool';
import { createRemovePlanStepTool } from './remove-plan-step.tool';
import { createReversePlanTool } from './reverse-plan.tool';
import { createSetPlanTool } from './set-plan.tool';
import { createSwapPlanStepsTool } from './swap-plan-steps.tool';
import { createUpdatePlanStepTool } from './update-plan-step.tool';

export function createPlanTools() {
  return [
    createAddPlanStepTool(),
    createClearPlanTool(),
    createGetPlanTool(),
    createMovePlanStepTool(),
    createRemovePlanStepTool(),
    createReversePlanTool(),
    createSetPlanTool(),
    createSwapPlanStepsTool(),
    createUpdatePlanStepTool(),
  ];
}
