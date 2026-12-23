import { useAgent } from '@copilotkit/react-core';

export function useAgentSnapshot(agentId: string) {
  'use no memo';
  const { agent } = useAgent({ agentId });
  return {
    agent,
    messages: [...agent.messages],
    state: agent.state,
    isRunning: agent.isRunning,
  };
}
