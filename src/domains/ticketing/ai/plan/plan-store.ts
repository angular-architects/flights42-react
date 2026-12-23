import { create } from 'zustand';

import type { Plan, PlanStep, PlanStepSpec } from './plan-model';

interface PlanState extends Plan {
  setPlan: (plan: { title?: string; steps: PlanStepSpec[] }) => void;
  addStep: (step: PlanStepSpec, position?: number) => void;
  removeStep: (id: string) => void;
  updateStep: (id: string, patch: Partial<PlanStepSpec>) => void;
  moveStep: (id: string, toPosition: number) => void;
  swapSteps: (idA: string, idB: string) => void;
  reverse: () => void;
  clear: () => void;
}

export const usePlanStore = create<PlanState>()((set) => ({
  title: '',
  steps: [],

  setPlan: ({ title, steps }) =>
    set((state) => ({
      title: title ?? state.title,
      steps: steps.map(withId),
    })),

  addStep: (step, position) =>
    set(({ steps }) => ({
      steps: steps.toSpliced((position ?? Infinity) - 1, 0, withId(step)),
    })),

  removeStep: (id) =>
    set(({ steps }) => ({ steps: steps.filter((step) => step.id !== id) })),

  updateStep: (id, patch) =>
    set(({ steps }) => ({
      steps: steps.map((step) =>
        step.id === id ? { ...step, ...patch } : step,
      ),
    })),

  moveStep: (id, toPosition) =>
    set(({ steps }) => {
      const step = steps.find((candidate) => candidate.id === id);
      if (!step) {
        return {};
      }
      const others = steps.filter((candidate) => candidate !== step);
      return { steps: others.toSpliced(toPosition - 1, 0, step) };
    }),

  swapSteps: (idA, idB) =>
    set(({ steps }) => {
      const a = steps.find((step) => step.id === idA);
      const b = steps.find((step) => step.id === idB);
      if (!a || !b) {
        return {};
      }
      return {
        steps: steps.map((step) => {
          if (step === a) {
            return b;
          }
          return step === b ? a : step;
        }),
      };
    }),

  reverse: () => set(({ steps }) => ({ steps: steps.toReversed() })),

  clear: () => set({ title: '', steps: [] }),
}));

function withId(step: PlanStepSpec): PlanStep {
  return { ...step, id: crypto.randomUUID() };
}
