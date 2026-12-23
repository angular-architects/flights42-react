import { type SubmitEvent, useEffect, useRef, useState } from 'react';

import { resetAgent } from '../util-copilotkit/create-agent';
import { useAgentSnapshot } from '../util-copilotkit/use-agent-snapshot';
import { useSendMessage } from '../util-copilotkit/use-send-message';
import styles from './assistant-chat.module.css';
import { type AgentMode, useAssistantStore } from './assistant-store';
import { ChatMessages } from './chat-messages';

interface ChatPanelProps {
  agentId: string;
  greeting?: string;
  hasModes: boolean;
  isOpen: boolean;
  onClose: () => void;
}

export function ChatPanel({
  agentId,
  greeting = 'Hi! How can I help you?',
  hasModes,
  isOpen,
  onClose,
}: ChatPanelProps) {
  const { agent, messages, isRunning } = useAgentSnapshot(agentId);
  const { mode, setMode } = useAssistantStore();
  const sendMessage = useSendMessage();
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const container = messagesRef.current;
    container?.scrollTo({ top: container.scrollHeight });
  }, [messages, isRunning, isOpen]);

  function submit(event: SubmitEvent) {
    event.preventDefault();
    if (draft.trim()) {
      setDraft('');
      void sendMessage(agent, draft);
    }
  }

  function switchMode(newMode: AgentMode) {
    resetAgent(agent);
    setMode(newMode);
  }

  return (
    <aside
      className={styles.panel}
      role="dialog"
      aria-label="AI Assistant"
      inert={!isOpen}>
      <header className={styles.header}>
        <div className={styles.title}>AI Assistant</div>
        <div className={styles.actions}>
          {hasModes && (
            <select
              className={styles.modeSelect}
              aria-label="Agent mode"
              value={mode}
              onChange={(event) => switchMode(event.target.value as AgentMode)}>
              <option value="plan">Plan</option>
              <option value="execution">Execution</option>
            </select>
          )}
          <button
            type="button"
            className={styles.iconBtn}
            title="Close"
            aria-label="Close"
            onClick={onClose}>
            ✕
          </button>
        </div>
      </header>

      <section ref={messagesRef} className={styles.messages} aria-live="polite">
        <ChatMessages
          agentId={agentId}
          greeting={greeting}
          messages={messages}
          isRunning={isRunning}
        />
      </section>

      <form className={styles.composer} autoComplete="off" onSubmit={submit}>
        <input
          ref={inputRef}
          className={styles.composerInput}
          aria-label="Message"
          placeholder="Your Question ..."
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        {isRunning && (
          <button
            type="button"
            className={styles.stopBtn}
            onClick={() => agent.abortRun()}>
            ■ Stop
          </button>
        )}
      </form>
    </aside>
  );
}
