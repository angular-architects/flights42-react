import {
  type AbstractAgent,
  randomUUID,
  type UserMessage,
} from '@ag-ui/client';
import { useCopilotKit } from '@copilotkit/react-core';

interface SendMessageOptions {
  role?: 'user' | 'developer';
  forwardedProps?: Record<string, unknown>;
}

export function useSendMessage() {
  const { copilotkit } = useCopilotKit();

  return async (
    agent: AbstractAgent,
    content: UserMessage['content'],
    { role = 'user', forwardedProps }: SendMessageOptions = {},
  ): Promise<void> => {
    const id = randomUUID();
    if (role === 'developer') {
      agent.addMessage({ id, role, content: String(content) });
    } else {
      agent.addMessage({ id, role, content });
    }
    await copilotkit.runAgent({ agent, forwardedProps });
  };
}
