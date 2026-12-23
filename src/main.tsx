import './styles/global.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { createAgents } from './app/agents';
import { App } from './app/app';
import { backendInfoQuery } from './domains/shared/util-common/backend-info';
import { loadConfig } from './domains/shared/util-common/config';
import { queryClient } from './domains/shared/util-common/query-client';

await loadConfig();
void queryClient.prefetchQuery(backendInfoQuery);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App agents={createAgents()} />
  </StrictMode>,
);
