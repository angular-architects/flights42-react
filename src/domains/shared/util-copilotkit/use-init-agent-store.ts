import {
  type CopilotKitProviderProps,
  useCopilotKit,
  useFrontendTools,
} from '@copilotkit/react-core';
import { useEffect } from 'react';

import type { AgentTool } from './agent-tool';
import { type AgentOptions, createAgent } from './create-agent';
import { type AgentStore, useAgentStore } from './use-agent-store';

interface InitAgentStoreConfig extends AgentOptions {
  frontendTools?: AgentTool[];
  components?: AgentTool[];
  toolCallRenderer?: CopilotKitProviderProps['renderToolCalls'];
}

export function useInitAgentStore({
  frontendTools = [],
  components = [],
  toolCallRenderer = [],
  ...options
}: InitAgentStoreConfig): AgentStore {
  const { copilotkit } = useCopilotKit();
  const { agentId } = options;

  if (!copilotkit.agents[agentId]) {
    const agent = createAgent(options);
    copilotkit.addAgent__unsafe_dev_only({ id: agentId, agent });
  }

  const tools = [...frontendTools, ...components].map((tool) => ({
    ...tool,
    agentId,
  }));
  useFrontendTools(tools, [tools]);

  useEffect(() => {
    for (const renderer of toolCallRenderer) {
      copilotkit.addHookRenderToolCall({ ...renderer, agentId });
    }
  }, [copilotkit, toolCallRenderer, agentId]);

  return useAgentStore(agentId);
}
