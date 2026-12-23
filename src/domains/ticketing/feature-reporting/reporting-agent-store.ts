import { useInitAgentStore } from '../../shared/util-copilotkit/use-init-agent-store';
import { createRenderChartTool } from './render-chart.tool';

export function useReportingAgentStore() {
  return useInitAgentStore({
    agentId: 'reportingAgent',
    frontendTools: [createRenderChartTool()],
  });
}
