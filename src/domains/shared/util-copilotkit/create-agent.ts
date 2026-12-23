import { type AbstractAgent, HttpAgent, randomUUID } from '@ag-ui/client';
import {
  exportA2UICatalog,
  type GenerativeUI,
} from '@copilotkit/react-core/generative-ui';
import {
  basicCatalog,
  createA2uiAdapter,
  toA2uiCatalog,
} from '@standard_ui/a2ui';
import { StandardUIMiddleware } from '@standard_ui/ag-ui/middleware';

import { agUiUrlFor } from '../util-common/config';
import {
  developerMessagesAsUser,
  hideA2uiActivities,
  SentFilterMiddleware,
} from './agent-middlewares';

export interface AgentOptions {
  agentId: string;
  ui?: GenerativeUI;
  hasServerMemory?: boolean;
  initialState?: unknown;
}

const sentFilters = new WeakMap<AbstractAgent, SentFilterMiddleware>();

export function createAgent({
  agentId,
  ui,
  hasServerMemory = false,
  initialState,
}: AgentOptions): HttpAgent {
  const agent = new HttpAgent({
    agentId,
    url: agUiUrlFor(agentId),
    threadId: randomUUID(),
    initialState,
  });

  agent.use(developerMessagesAsUser);

  if (hasServerMemory) {
    const sentFilter = new SentFilterMiddleware();
    sentFilters.set(agent, sentFilter);
    agent.use(sentFilter);
  }

  if (ui) {
    agent.use(hideA2uiActivities, createA2uiMiddleware(ui));
  }

  return agent;
}

export function resetAgent(agent: AbstractAgent): void {
  agent.abortRun();
  agent.threadId = randomUUID();
  agent.setMessages([]);
  sentFilters.get(agent)?.clear();
}

function createA2uiMiddleware(ui: GenerativeUI): StandardUIMiddleware {
  const exported = toA2uiCatalog(exportA2UICatalog(ui));
  const catalog = {
    ...exported,
    functions: { ...exported.functions, ...basicCatalog.functions },
  };
  const adapter = createA2uiAdapter({ catalogs: [catalog] });
  return new StandardUIMiddleware({ a2uiActivities: { adapter } });
}
