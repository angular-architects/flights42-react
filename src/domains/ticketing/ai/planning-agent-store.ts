import { useNavigate } from 'react-router';

import { messageWidget } from '../../shared/ui-assistant/message-widget';
import { useInitAgentStore } from '../../shared/util-copilotkit/use-init-agent-store';
import { createFindFlightsTool } from './tools/find-flights.tool';
import { createGetCurrentBasketTool } from './tools/get-current-basket.tool';
import { createGetLoadedFlightsTool } from './tools/get-loaded-flights.tool';
import { createPlanTools } from './tools/plan/plan-tools';
import { planWidget } from './widgets/plan-widget';

export function usePlanningAgentStore() {
  const navigate = useNavigate();

  return useInitAgentStore({
    agentId: 'planningAgent',
    hasServerMemory: true,
    frontendTools: [
      createFindFlightsTool(navigate),
      createGetLoadedFlightsTool(),
      createGetCurrentBasketTool(),
      ...createPlanTools(),
    ],
    components: [messageWidget, planWidget],
  });
}
