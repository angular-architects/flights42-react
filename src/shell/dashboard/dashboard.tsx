import {
  CopilotChatConfigurationProvider,
  useRenderActivityMessage,
} from '@copilotkit/react-core';
import { useNavigate } from 'react-router';

import { PromptForm } from '../../domains/shared/ui-assistant/prompt-form';
import { ToolStatus } from '../../domains/shared/ui-assistant/tool-status';
import { useAgentTools } from '../../domains/shared/util-copilotkit/agent-tool';
import { resetAgent } from '../../domains/shared/util-copilotkit/create-agent';
import { collectToolCalls } from '../../domains/shared/util-copilotkit/tool-calls';
import { useAgentSnapshot } from '../../domains/shared/util-copilotkit/use-agent-snapshot';
import { useSendMessage } from '../../domains/shared/util-copilotkit/use-send-message';
import styles from './dashboard.module.css';
import { useDashboardPrefs } from './dashboard-prefs';
import { examplePrompts } from './example-prompts';
import { PreventCaching } from './prevent-caching';
import { createSubmitFlightSearchTool } from './submit-flight-search.tool';

const DASHBOARD_AGENT = 'dashboardAgent';

export function Dashboard() {
  const navigate = useNavigate();
  useAgentTools(DASHBOARD_AGENT, [createSubmitFlightSearchTool(navigate)]);
  const { agent, messages, isRunning } = useAgentSnapshot(DASHBOARD_AGENT);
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
      <CopilotChatConfigurationProvider
        agentId={DASHBOARD_AGENT}
        threadId={agent.threadId}>
        <DashboardOutput />
      </CopilotChatConfigurationProvider>
    </>
  );
}

function DashboardOutput() {
  const { messages } = useAgentSnapshot(DASHBOARD_AGENT);
  const { renderActivityMessage } = useRenderActivityMessage();

  return (
    <section className={`dashboard-output ${styles.output}`}>
      {messages
        .filter((message) => message.role === 'activity')
        .map((message) => renderActivityMessage(message))}
    </section>
  );
}
