import { randomUUID } from '@ag-ui/client';

import { resetAgent } from '../../shared/util-copilotkit/create-agent';
import { useAgentStore } from '../../shared/util-copilotkit/use-agent-store';
import { useSendMessage } from '../../shared/util-copilotkit/use-send-message';
import {
  extractTravelPlan,
  initialTravelPlan,
  type TravelPlan,
} from './travel-plan';
import { useTravelPlannerAgentStore } from './travel-planner-agent-store';
import { buildPlannerPrompt, buildRefinementPreamble } from './travel-prompts';
import { TRAVEL_REFINEMENT_AGENT } from './travel-refinement-agent-store';
import type { TravelRequest } from './travel-request';

export function useTravelPlanner() {
  const planner = useTravelPlannerAgentStore();
  const refinement = useAgentStore(TRAVEL_REFINEMENT_AGENT);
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
