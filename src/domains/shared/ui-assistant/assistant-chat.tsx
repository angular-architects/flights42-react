import {
  CopilotChatConfigurationProvider,
  CopilotKitStyles,
} from '@copilotkit/react-core';
import { useState } from 'react';

import type { AgentStore } from '../util-copilotkit/use-agent-store';
import styles from './assistant-chat.module.css';
import { useAssistantStore } from './assistant-store';
import { ChatPanel } from './chat-panel';

interface AssistantChatProps {
  store: AgentStore;
  planningStore?: AgentStore;
  greeting?: string;
}

export function AssistantChat({
  store,
  planningStore,
  greeting,
}: AssistantChatProps) {
  const mode = useAssistantStore((state) => state.mode);
  const [isOpen, setIsOpen] = useState(false);

  const activeStore = (mode === 'plan' && planningStore) || store;

  return (
    <div className={styles.assistant}>
      <CopilotKitStyles />
      <button
        type="button"
        className={styles.toggle}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}>
        💬 Assistant
      </button>

      <CopilotChatConfigurationProvider
        agentId={activeStore.agentId}
        threadId={activeStore.threadId}>
        <ChatPanel
          key={activeStore.agentId}
          store={activeStore}
          greeting={greeting}
          hasModes={planningStore !== undefined}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        />
      </CopilotChatConfigurationProvider>
    </div>
  );
}
