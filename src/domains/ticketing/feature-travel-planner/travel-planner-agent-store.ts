import { messageWidget } from '../../shared/ui-assistant/message-widget';
import { useInitAgentStore } from '../../shared/util-copilotkit/use-init-agent-store';
import { flightWidget } from '../ui/flight-widget';
import { hotelWidget } from '../ui/hotel-widget';

export function useTravelPlannerAgentStore() {
  return useInitAgentStore({
    agentId: 'travelPlannerAgent',
    components: [messageWidget, flightWidget, hotelWidget],
  });
}
