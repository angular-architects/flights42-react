import type { Message, ToolMessage } from '@ag-ui/client';
import {
  useRenderActivityMessage,
  useRenderToolCall,
} from '@copilotkit/react-core';

import { Markdown } from '../ui-common/markdown';
import { ChatBubble } from './chat-bubble';
import { ChatInterrupts } from './chat-interrupts';
import { WaitIndicator } from './wait-indicator';

const HIDDEN_TOOLS = ['render_a2ui'];

interface ChatMessagesProps {
  agentId: string;
  greeting: string;
  messages: Message[];
  isRunning: boolean;
}

export function ChatMessages({
  agentId,
  greeting,
  messages,
  isRunning,
}: ChatMessagesProps) {
  const toolMessages = messages.filter((message) => message.role === 'tool');
  const chatMessages = messages.filter((message) => message.role !== 'tool');

  return (
    <>
      <ChatBubble>
        <Markdown>{greeting}</Markdown>
      </ChatBubble>

      {chatMessages.map((message) => (
        <ChatMessage
          key={message.id}
          message={message}
          toolMessages={toolMessages}
        />
      ))}

      <ChatInterrupts agentId={agentId} />

      {isRunning && (
        <ChatBubble>
          <WaitIndicator />
        </ChatBubble>
      )}
    </>
  );
}

interface ChatMessageProps {
  message: Message;
  toolMessages: ToolMessage[];
}

function ChatMessage({ message, toolMessages }: ChatMessageProps) {
  const renderToolCall = useRenderToolCall();
  const { renderActivityMessage } = useRenderActivityMessage();

  switch (message.role) {
    case 'user':
      return (
        <ChatBubble isUser>
          <Markdown>{String(message.content)}</Markdown>
        </ChatBubble>
      );

    case 'assistant': {
      const toolCalls = (message.toolCalls ?? []).filter(
        (toolCall) => !HIDDEN_TOOLS.includes(toolCall.function.name),
      );
      return (
        <>
          {message.content && (
            <ChatBubble>
              <Markdown>{message.content}</Markdown>
            </ChatBubble>
          )}
          {toolCalls.map((toolCall) => (
            <ChatBubble key={toolCall.id}>
              {renderToolCall({
                toolCall,
                toolMessage: toolMessages.find(
                  (toolMessage) => toolMessage.toolCallId === toolCall.id,
                ),
              })}
            </ChatBubble>
          ))}
        </>
      );
    }

    case 'activity':
      return <ChatBubble>{renderActivityMessage(message)}</ChatBubble>;

    default:
      return null;
  }
}
