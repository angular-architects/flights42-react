import type { Message } from '@ag-ui/client';

export interface ToolCallInfo {
  id: string;
  name: string;
  args: unknown;
  status: 'pending' | 'complete';
}

export function collectToolCalls(messages: readonly Message[]): ToolCallInfo[] {
  const answeredIds = new Set(
    messages
      .filter((message) => message.role === 'tool')
      .map((message) => message.toolCallId),
  );

  return messages
    .filter((message) => message.role === 'assistant')
    .flatMap((message) => message.toolCalls ?? [])
    .map((toolCall) => ({
      id: toolCall.id,
      name: toolCall.function.name,
      args: parseArguments(toolCall.function.arguments),
      status: answeredIds.has(toolCall.id) ? 'complete' : 'pending',
    }));
}

export function getCurrentStatus(
  toolCalls: readonly ToolCallInfo[],
  isRunning: boolean,
): string {
  const pending = toolCalls.findLast((call) => call.status === 'pending');
  if (pending) {
    return `Running tool: ${pending.name}`;
  }
  return isRunning ? 'Thinking' : 'Ready';
}

export function getArgument(toolCall: ToolCallInfo, name: string): unknown {
  return (toolCall.args as Record<string, unknown> | null)?.[name];
}

function parseArguments(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
