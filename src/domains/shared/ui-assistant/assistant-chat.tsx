import {
  CopilotChatConfigurationProvider,
  CopilotKitStyles,
} from '@copilotkit/react-core';
import { useState } from 'react';

import styles from './assistant-chat.module.css';
import { useAssistantStore } from './assistant-store';
import { ChatPanel } from './chat-panel';

export function AssistantChat() {
  const { chat, mode } = useAssistantStore();
  const [isOpen, setIsOpen] = useState(false);

  if (!chat) {
    return null;
  }

  const { agentId, planningAgentId, greeting } = chat;
  const isPlanning = mode === 'plan' && planningAgentId !== undefined;
  const activeAgentId = isPlanning ? planningAgentId : agentId;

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

      <CopilotChatConfigurationProvider agentId={activeAgentId}>
        <ChatPanel
          key={activeAgentId}
          agentId={activeAgentId}
          greeting={greeting}
          hasModes={planningAgentId !== undefined}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        />
      </CopilotChatConfigurationProvider>
    </div>
  );
}
