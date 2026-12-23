import {
  type BaseEvent,
  EventType,
  randomUUID,
  type RunAgentInput,
} from '@ag-ui/client';
import { http, HttpResponse } from 'msw';

import { agUiUrlFor } from '../domains/shared/util-common/config';
import { mockServer } from './mock-server';

export type AgentTurn = BaseEvent[];

export function mockAgent(
  agentId: string,
  turns: AgentTurn[],
): RunAgentInput[] {
  const inputs: RunAgentInput[] = [];

  mockServer.use(
    http.post(agUiUrlFor(agentId), async ({ request }) => {
      const input = (await request.json()) as RunAgentInput;
      const { threadId, runId } = input;
      const turn = turns[inputs.length] ?? [];
      inputs.push(input);

      return toSseResponse([
        { type: EventType.RUN_STARTED, threadId, runId },
        ...turn,
        { type: EventType.RUN_FINISHED, threadId, runId },
      ]);
    }),
  );

  return inputs;
}

export function textMessage(delta: string): AgentTurn {
  const messageId = randomUUID();
  return [
    { type: EventType.TEXT_MESSAGE_START, messageId, role: 'assistant' },
    { type: EventType.TEXT_MESSAGE_CONTENT, messageId, delta },
    { type: EventType.TEXT_MESSAGE_END, messageId },
  ];
}

export function toolCall(toolCallName: string, args: object): AgentTurn {
  const toolCallId = randomUUID();
  return [
    { type: EventType.TOOL_CALL_START, toolCallId, toolCallName },
    {
      type: EventType.TOOL_CALL_ARGS,
      toolCallId,
      delta: JSON.stringify(args),
    },
    { type: EventType.TOOL_CALL_END, toolCallId },
  ];
}

function toSseResponse(events: BaseEvent[]) {
  const body = events
    .map((event) => `data: ${JSON.stringify(event)}\n\n`)
    .join('');
  return new HttpResponse(body, {
    headers: { 'Content-Type': 'text/event-stream' },
  });
}
