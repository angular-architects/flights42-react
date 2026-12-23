import type { Interrupt } from '@ag-ui/client';
import { useInterrupt } from '@copilotkit/react-core';

import styles from './assistant-chat.module.css';
import { ChatBubble } from './chat-bubble';

interface InterruptOption {
  label: string;
  payload: Record<string, unknown>;
}

interface MastraMetadata {
  mastra?: { suspendPayload?: { options?: InterruptOption[] } };
}

const DEFAULT_OPTIONS: InterruptOption[] = [
  { label: 'Accept', payload: { approved: true } },
  { label: 'Decline', payload: { approved: false } },
];

interface ChatInterruptsProps {
  agentId: string;
}

export function ChatInterrupts({ agentId }: ChatInterruptsProps) {
  return useInterrupt({
    agentId,
    renderInChat: false,
    render: ({ interrupts, resolve }) => (
      <>
        {interrupts.map((interrupt) => (
          <ChatBubble key={interrupt.id}>
            <p>{interrupt.message ?? 'Approval needed'}</p>
            <div className={styles.interruptActions}>
              {getOptions(interrupt).map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => void resolve(option.payload, interrupt.id)}>
                  {option.label}
                </button>
              ))}
            </div>
          </ChatBubble>
        ))}
      </>
    ),
  });
}

function getOptions(interrupt: Interrupt): InterruptOption[] {
  const metadata = interrupt.metadata as MastraMetadata | undefined;
  const options = metadata?.mastra?.suspendPayload?.options;
  return options?.length ? options : DEFAULT_OPTIONS;
}
