import { randomUUID } from '@ag-ui/client';

import { resetAgent } from '../../shared/util-copilotkit/create-agent';
import { useAgentSnapshot } from '../../shared/util-copilotkit/use-agent-snapshot';
import { useSendMessage } from '../../shared/util-copilotkit/use-send-message';
import { TRAVEL_PLANNER_AGENT, TRAVEL_REFINEMENT_AGENT } from './travel-agents';
import {
  extractTravelPlan,
  initialTravelPlan,
  type TravelPlan,
} from './travel-plan';
import { buildPlannerPrompt, buildRefinementPreamble } from './travel-prompts';
import type { TravelRequest } from './travel-request';

export function useTravelPlanner() {
  const planner = useAgentSnapshot(TRAVEL_PLANNER_AGENT);
  const refinement = useAgentSnapshot(TRAVEL_REFINEMENT_AGENT);
  const sendMessage = useSendMessage();

  async function submit(request: TravelRequest) {
    resetAgent(planner.agent);
    resetAgent(refinement.agent);
    refinement.agent.setState(initialTravelPlan);

    if (request.preferences.trim()) {
      refinement.agent.addMessage({
        id: randomUUID(),
        role: 'developer',
        content: buildRefinementPreamble(request.preferences),
      });
    }

    await sendMessage(planner.agent, buildPlannerPrompt(request));

    const plan = extractTravelPlan(planner.agent.messages);
    if (plan) {
      refinement.agent.setState(plan);
    }
  }

  return {
    plan: refinement.state as TravelPlan,
    messages: planner.messages,
    isRunning: planner.isRunning,
    submit,
    stop: () => planner.agent.abortRun(),
  };
}
