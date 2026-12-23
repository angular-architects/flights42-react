import { z } from 'zod';

import { createTool } from '../../shared/util-copilotkit/agent-tool';

export const reportingChartSchema = z.object({
  title: z.string(),
  data: z.array(z.object({ name: z.string(), value: z.number() })),
});

export type ReportingChart = z.infer<typeof reportingChartSchema>;

export function createRenderChartTool() {
  return createTool({
    name: 'renderChart',
    description:
      'Renders the supplied data as a bar chart in the user interface.',
    parameters: reportingChartSchema,
    handler: async () => ({ ok: true }),
  });
}
