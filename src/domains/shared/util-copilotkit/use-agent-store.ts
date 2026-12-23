import type { AbstractAgent, Message } from '@ag-ui/client';
import { useAgent } from '@copilotkit/react-core';

export interface AgentStore {
  agentId: string;
  threadId: string;
  agent: AbstractAgent;
  messages: Message[];
  state: unknown;
  isRunning: boolean;
}

export function useAgentStore(agentId: string): AgentStore {
  'use no memo';
  const { agent } = useAgent({ agentId });
  return {
    agentId,
    threadId: agent.threadId,
    agent,
    messages: [...agent.messages],
    state: agent.state,
    isRunning: agent.isRunning,
  };
}
