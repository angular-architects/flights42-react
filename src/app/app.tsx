import type { HttpAgent } from '@ag-ui/client';
import { CopilotKitProvider } from '@copilotkit/react-core';
import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';

import { queryClient } from '../domains/shared/util-common/query-client';
import { ticketingUI } from '../domains/ticketing/ai/custom-catalog/ticketing-ui';
import { mcpAppsConfig } from './mcp-apps-config';
import { router } from './router';

const generativeUI = { ui: ticketingUI, includeCatalog: false };

interface AppProps {
  agents: Record<string, HttpAgent>;
}

export function App({ agents }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <CopilotKitProvider
        selfManagedAgents={agents}
        generativeUI={generativeUI}
        mcpApps={mcpAppsConfig}
        enableInspector={false}>
        <RouterProvider router={router} />
      </CopilotKitProvider>
    </QueryClientProvider>
  );
}
