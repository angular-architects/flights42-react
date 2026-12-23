import type { PlanStep, PlanStepAction } from './plan-model';

const verbs: Record<PlanStepAction, string> = {
  book: 'Book',
  cancel: 'Cancel',
  other: 'Do',
};

export function buildExecutionMessage(steps: PlanStep[]): string {
  return `Execute the following plan now. Perform ALL ${steps.length} steps, in
EXACTLY this order, one after another — do not reorder, skip, merge,
add, or stop early. After each step's confirmation, immediately
continue with the next step until every step is done:

${steps.map(describeStep).join('\n')}`;
}

function describeStep(step: PlanStep, index: number): string {
  const flight = step.flightId ? `flight ${step.flightId} — ` : '';
  return `${index + 1}. ${verbs[step.action]} ${flight}${step.description}`;
}
