import { useNavigate } from 'react-router';

import { useInitAgentStore } from '../../domains/shared/util-copilotkit/use-init-agent-store';
import { ticketingUI } from '../../domains/ticketing/ai/custom-catalog/ticketing-ui';
import { createSubmitFlightSearchTool } from './submit-flight-search.tool';

export function useDashboardAgentStore() {
  const navigate = useNavigate();

  return useInitAgentStore({
    agentId: 'dashboardAgent',
    ui: ticketingUI,
    frontendTools: [createSubmitFlightSearchTool(navigate)],
  });
}
