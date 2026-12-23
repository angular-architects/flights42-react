import { useNavigate } from 'react-router';

import { messageWidget } from '../../shared/ui-assistant/message-widget';
import { useInitAgentStore } from '../../shared/util-copilotkit/use-init-agent-store';
import { destinationInfoCard } from '../ui/destination-info-card';
import { flightWidget } from '../ui/flight-widget';
import { hotelWidget } from '../ui/hotel-widget';
import {
  bookFlightActionCard,
  cancelFlightActionCard,
} from './action-cards/flight-action-cards';
import { ticketingUI } from './custom-catalog/ticketing-ui';
import { createCheckInTool } from './tools/check-in.tool';
import { createDisplayFlightDetailTool } from './tools/display-flight-detail.tool';
import { createFindFlightsTool } from './tools/find-flights.tool';
import { createGetCurrentBasketTool } from './tools/get-current-basket.tool';
import { createGetLoadedFlightsTool } from './tools/get-loaded-flights.tool';
import { createToggleFlightSelectionTool } from './tools/toggle-flight-selection.tool';

export const TICKETING_AGENT = 'ticketingAgent';

export function useTicketingAgentStore() {
  const navigate = useNavigate();

  return useInitAgentStore({
    agentId: TICKETING_AGENT,
    hasServerMemory: true,
    ui: ticketingUI,
    frontendTools: [
      createFindFlightsTool(navigate),
      createGetLoadedFlightsTool(),
      createToggleFlightSelectionTool(),
      createGetCurrentBasketTool(),
      createDisplayFlightDetailTool(navigate),
      createCheckInTool(navigate),
    ],
    toolCallRenderer: [bookFlightActionCard, cancelFlightActionCard],
    components: [messageWidget, flightWidget, hotelWidget, destinationInfoCard],
  });
}
