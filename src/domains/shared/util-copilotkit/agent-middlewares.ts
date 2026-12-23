import {
  type AbstractAgent,
  type BaseEvent,
  EventType,
  type Message,
  Middleware,
  type MiddlewareFunction,
  type RunAgentInput,
} from '@ag-ui/client';
import { A2UI_ACTIVITY_TYPE } from '@standard_ui/ag-ui';
import { filter, map, type Observable, tap } from 'rxjs';

export const developerMessagesAsUser: MiddlewareFunction = (input, next) => {
  const messages = input.messages.map((message) =>
    message.role === 'developer'
      ? { ...message, role: 'user' as const }
      : message,
  );
  return next.run({ ...input, messages });
};

export const hideA2uiActivities: MiddlewareFunction = (input, next) =>
  next
    .run(input)
    .pipe(filter((event) => event.activityType !== A2UI_ACTIVITY_TYPE));

export class SentFilterMiddleware extends Middleware {
  private readonly sentMessageIds = new Set<string>();

  override run(
    input: RunAgentInput,
    next: AbstractAgent,
  ): Observable<BaseEvent> {
    if (input.forwardedProps?.__proxiedMCPRequest) {
      return next.run(input);
    }

    const messages = selectUnsentMessages(input.messages, this.sentMessageIds);
    this.markSent(input.messages);

    return this.runNextWithState({ ...input, messages }, next).pipe(
      tap(({ event, messages: received }) => {
        if (event.type === EventType.RUN_FINISHED) {
          this.markSent(received);
        }
      }),
      map(({ event }) => event),
    );
  }

  clear(): void {
    this.sentMessageIds.clear();
  }

  private markSent(messages: readonly Message[]): void {
    for (const message of messages) {
      this.sentMessageIds.add(message.id);
    }
  }
}

export function selectUnsentMessages(
  messages: readonly Message[],
  sentMessageIds: ReadonlySet<string>,
): Message[] {
  const isUnsent = (message: Message) => !sentMessageIds.has(message.id);

  const answeredToolCallIds = new Set(
    messages
      .filter((message) => message.role === 'tool')
      .filter(isUnsent)
      .map((message) => message.toolCallId),
  );

  return messages.filter(
    (message) =>
      isUnsent(message) ||
      (message.role === 'assistant' &&
        message.toolCalls?.some(({ id }) => answeredToolCallIds.has(id))),
  );
}
