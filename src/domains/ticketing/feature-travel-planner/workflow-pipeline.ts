import type { Message } from '@ag-ui/client';

import {
  BACKGROUND_TASK_ACTIVITY_TYPE,
  backgroundTaskContentSchema,
  type BackgroundTaskProgress,
  readBackgroundTaskProgress,
} from '../../shared/util-copilotkit/background-task';
import {
  collectToolCalls,
  type ToolCallInfo,
} from '../../shared/util-copilotkit/tool-calls';

const PIPELINE_STEPS = [
  { id: 'findFlights', label: 'Flights' },
  { id: 'findHotels', label: 'Hotels' },
  { id: 'finalize', label: 'Travel Plan' },
];

const WIDGETS = ['messageWidget', 'flightWidget', 'hotelWidget'];

export interface PipelineStep {
  id: string;
  label: string;
  state: 'upcoming' | 'active' | 'done';
}

export function selectProgress(
  messages: readonly Message[],
): BackgroundTaskProgress {
  const activity = messages.findLast(
    (message) =>
      message.role === 'activity' &&
      message.activityType === BACKGROUND_TASK_ACTIVITY_TYPE,
  );
  const { data } = backgroundTaskContentSchema.safeParse(activity?.content);
  return readBackgroundTaskProgress(data);
}

export function selectWorkflowCalls(
  messages: readonly Message[],
  progress: BackgroundTaskProgress,
): ToolCallInfo[] {
  const toolCalls = collectToolCalls(messages).filter(
    (toolCall) => !WIDGETS.includes(toolCall.name),
  );
  const serviceCalls = progress.serviceCalls.map((call, index) => ({
    id: `${call.step}-${call.tool}-${index}`,
    name: `${call.tool} (${call.step})`,
    args: call.args,
    status: 'complete' as const,
  }));
  return [...toolCalls, ...serviceCalls];
}

export function buildPipeline(
  { startedSteps, finishedSteps }: BackgroundTaskProgress,
  isRunning: boolean,
): PipelineStep[] {
  function getState(index: number): PipelineStep['state'] {
    const id = PIPELINE_STEPS[index]?.id ?? '';
    const previousId = PIPELINE_STEPS[index - 1]?.id;
    const nextId = PIPELINE_STEPS[index + 1]?.id;

    if (!isRunning) {
      return 'done';
    }
    if (nextId && (finishedSteps.has(id) || startedSteps.has(nextId))) {
      return 'done';
    }
    if (!previousId || finishedSteps.has(previousId) || startedSteps.has(id)) {
      return 'active';
    }
    return 'upcoming';
  }

  return PIPELINE_STEPS.map((step, index) => ({
    ...step,
    state: getState(index),
  }));
}
