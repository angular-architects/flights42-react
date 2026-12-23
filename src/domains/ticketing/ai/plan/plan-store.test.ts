import type { PlanStepSpec } from './plan-model';
import { usePlanStore } from './plan-store';

const steps: PlanStepSpec[] = [
  { action: 'book', description: 'A' },
  { action: 'cancel', description: 'B' },
  { action: 'other', description: 'C' },
];

function getOrder(): string {
  const { steps } = usePlanStore.getState();
  return steps.map((step) => step.description).join('');
}

function getId(description: string): string {
  const { steps } = usePlanStore.getState();
  return steps.find((step) => step.description === description)?.id ?? '';
}

describe('plan store', () => {
  const store = usePlanStore.getState();

  beforeEach(() => store.setPlan({ title: 'Trip', steps }));

  it('adds a step at the end or at a position', () => {
    store.addStep({ action: 'other', description: 'D' });
    store.addStep({ action: 'other', description: 'X' }, 1);

    expect(getOrder()).toBe('XABCD');
  });

  it('moves a step to a position', () => {
    store.moveStep(getId('A'), 3);
    expect(getOrder()).toBe('BCA');

    store.moveStep(getId('A'), 1);
    expect(getOrder()).toBe('ABC');
  });

  it('swaps two steps', () => {
    store.swapSteps(getId('A'), getId('C'));

    expect(getOrder()).toBe('CBA');
  });

  it('updates, removes and reverses steps', () => {
    store.updateStep(getId('B'), { description: 'Y' });
    store.removeStep(getId('A'));
    store.reverse();

    expect(getOrder()).toBe('CY');
  });
});
