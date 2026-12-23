import type { Message } from '@ag-ui/client';
import {
  CopilotChatConfigurationProvider,
  useRenderActivityMessage,
} from '@copilotkit/react-core';

import { PromptForm } from '../../domains/shared/ui-assistant/prompt-form';
import { ToolStatus } from '../../domains/shared/ui-assistant/tool-status';
import { resetAgent } from '../../domains/shared/util-copilotkit/create-agent';
import { collectToolCalls } from '../../domains/shared/util-copilotkit/tool-calls';
import { useSendMessage } from '../../domains/shared/util-copilotkit/use-send-message';
import styles from './dashboard.module.css';
import { useDashboardAgentStore } from './dashboard-agent-store';
import { useDashboardPrefs } from './dashboard-prefs';
import { examplePrompts } from './example-prompts';
import { PreventCaching } from './prevent-caching';

export function Dashboard() {
  const { agentId, threadId, agent, messages, isRunning } =
    useDashboardAgentStore();
  const sendMessage = useSendMessage();
  const { preventCaching } = useDashboardPrefs();
  const hasOutput = messages.some((message) => message.role === 'activity');

  function submit(prompt: string) {
    resetAgent(agent);
    void sendMessage(agent, prompt, { forwardedProps: { preventCaching } });
  }

  return (
    <>
      <h1>Dynamic Dashboard</h1>
      <PromptForm
        placeholder="Describe your dashboard..."
        examplePrompts={examplePrompts}
        isRunning={isRunning}
        onSubmit={submit}>
        {hasOutput && (
          <button type="reset" onClick={() => resetAgent(agent)}>
            Reset
          </button>
        )}
        <PreventCaching />
      </PromptForm>
      <ToolStatus
        toolCalls={collectToolCalls(messages)}
        isRunning={isRunning}
      />
      <CopilotChatConfigurationProvider agentId={agentId} threadId={threadId}>
        <DashboardOutput messages={messages} />
      </CopilotChatConfigurationProvider>
    </>
  );
}

interface DashboardOutputProps {
  messages: Message[];
}

function DashboardOutput({ messages }: DashboardOutputProps) {
  const { renderActivityMessage } = useRenderActivityMessage();

  return (
    <section className={`dashboard-output ${styles.output}`}>
      {messages
        .filter((message) => message.role === 'activity')
        .map((message) => renderActivityMessage(message))}
    </section>
  );
}
