import { messageWidget } from '../../shared/ui-assistant/message-widget';
import { useInitAgentStore } from '../../shared/util-copilotkit/use-init-agent-store';
import { flightWidget } from '../ui/flight-widget';
import { hotelWidget } from '../ui/hotel-widget';
import { initialTravelPlan } from './travel-plan';

export const TRAVEL_REFINEMENT_AGENT = 'travelRefinementAgent';

export function useTravelRefinementAgentStore() {
  return useInitAgentStore({
    agentId: TRAVEL_REFINEMENT_AGENT,
    hasServerMemory: true,
    initialState: initialTravelPlan,
    components: [messageWidget, flightWidget, hotelWidget],
  });
}
