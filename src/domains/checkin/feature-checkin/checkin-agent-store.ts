import { useInitAgentStore } from '../../shared/util-copilotkit/use-init-agent-store';
import type { TicketInfo } from '../data/ticket-info';
import { createFillCheckinFormTool } from './fill-checkin-form.tool';

export function useCheckinAgentStore(
  onExtracted: (ticket: TicketInfo) => void,
) {
  return useInitAgentStore({
    agentId: 'checkinAgent',
    frontendTools: [createFillCheckinFormTool(onExtracted)],
  });
}
