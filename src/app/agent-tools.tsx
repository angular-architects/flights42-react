import { useDefaultRenderTool } from '@copilotkit/react-core';
import { useGenerativeUIFunction } from '@copilotkit/react-core/generative-ui';
import { useNavigate } from 'react-router';

import { messageWidget } from '../domains/shared/ui-assistant/message-widget';
import { useAgentTools } from '../domains/shared/util-copilotkit/agent-tool';
import { useFlightActionCards } from '../domains/ticketing/ai/action-cards/use-flight-action-cards';
import {
  PLANNING_AGENT,
  TICKETING_AGENT,
} from '../domains/ticketing/ai/agent-ids';
import { ticketingUI } from '../domains/ticketing/ai/custom-catalog/ticketing-ui';
import { createCheckInTool } from '../domains/ticketing/ai/tools/check-in.tool';
import { createDisplayFlightDetailTool } from '../domains/ticketing/ai/tools/display-flight-detail.tool';
import { createFindFlightsTool } from '../domains/ticketing/ai/tools/find-flights.tool';
import { getCurrentBasketTool } from '../domains/ticketing/ai/tools/get-current-basket.tool';
import { getLoadedFlightsTool } from '../domains/ticketing/ai/tools/get-loaded-flights.tool';
import { planTools } from '../domains/ticketing/ai/tools/plan/plan-tools';
import { toggleFlightSelectionTool } from '../domains/ticketing/ai/tools/toggle-flight-selection.tool';
import { planWidget } from '../domains/ticketing/ai/widgets/plan-widget';
import {
  TRAVEL_PLANNER_AGENT,
  TRAVEL_REFINEMENT_AGENT,
} from '../domains/ticketing/feature-travel-planner/travel-agents';
import { destinationInfoCard } from '../domains/ticketing/ui/destination-info-card';
import { flightWidget } from '../domains/ticketing/ui/flight-widget';
import { hotelWidget } from '../domains/ticketing/ui/hotel-widget';

const travelWidgets = [messageWidget, flightWidget, hotelWidget];

export function AgentTools() {
  const navigate = useNavigate();
  const findFlightsTool = createFindFlightsTool(navigate);

  useAgentTools(TICKETING_AGENT, [
    findFlightsTool,
    getLoadedFlightsTool,
    getCurrentBasketTool,
    toggleFlightSelectionTool,
    createDisplayFlightDetailTool(navigate),
    createCheckInTool(navigate),
    messageWidget,
    flightWidget,
    hotelWidget,
    destinationInfoCard,
  ]);

  useAgentTools(PLANNING_AGENT, [
    findFlightsTool,
    getLoadedFlightsTool,
    getCurrentBasketTool,
    ...planTools,
    messageWidget,
    planWidget,
  ]);

  useAgentTools(TRAVEL_PLANNER_AGENT, travelWidgets);
  useAgentTools(TRAVEL_REFINEMENT_AGENT, travelWidgets);

  useFlightActionCards();
  useDefaultRenderTool();

  useGenerativeUIFunction(ticketingUI, 'checkIn', ({ flightId }) => {
    void navigate(`/checkin?ticketId=${flightId}`);
  });

  return null;
}
