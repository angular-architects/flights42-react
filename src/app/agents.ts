import type { HttpAgent } from '@ag-ui/client';

import {
  type AgentOptions,
  createAgent,
} from '../domains/shared/util-copilotkit/create-agent';
import { ticketingUI } from '../domains/ticketing/ai/custom-catalog/ticketing-ui';
import { initialTravelPlan } from '../domains/ticketing/feature-travel-planner/travel-plan';

const agentOptions: Omit<AgentOptions, 'ui'>[] = [
  { agentId: 'ticketingAgent', hasServerMemory: true },
  { agentId: 'planningAgent', hasServerMemory: true },
  { agentId: 'travelPlannerAgent' },
  {
    agentId: 'travelRefinementAgent',
    hasServerMemory: true,
    initialState: initialTravelPlan,
  },
  { agentId: 'reportingAgent' },
  { agentId: 'checkinAgent' },
  { agentId: 'dashboardAgent' },
];

export function createAgents(): Record<string, HttpAgent> {
  return Object.fromEntries(
    agentOptions.map((options) => [
      options.agentId,
      createAgent({ ...options, ui: ticketingUI }),
    ]),
  );
}
