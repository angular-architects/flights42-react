import type { Message } from '@ag-ui/client';

import { PromptForm } from '../../shared/ui-assistant/prompt-form';
import { ToolStatus } from '../../shared/ui-assistant/tool-status';
import { Markdown } from '../../shared/ui-common/markdown';
import { resetAgent } from '../../shared/util-copilotkit/create-agent';
import {
  collectToolCalls,
  getArgument,
  type ToolCallInfo,
} from '../../shared/util-copilotkit/tool-calls';
import { useSendMessage } from '../../shared/util-copilotkit/use-send-message';
import { CodeDetails } from './code-details';
import { examplePrompts } from './example-prompts';
import {
  type ReportingChart as Chart,
  reportingChartSchema,
} from './render-chart.tool';
import { useReportingAgentStore } from './reporting-agent-store';
import { ReportingChart } from './reporting-chart';

export function ReportingPage() {
  const { agent, messages, isRunning } = useReportingAgentStore();
  const sendMessage = useSendMessage();

  const toolCalls = collectToolCalls(messages);
  const chart = findChart(toolCalls);
  const answer = findAnswer(messages);

  function submit(prompt: string) {
    resetAgent(agent);
    void sendMessage(agent, prompt);
  }

  return (
    <>
      <h1>Reporting</h1>
      <PromptForm
        placeholder="Describe your chart..."
        examplePrompts={examplePrompts}
        isRunning={isRunning}
        onSubmit={submit}
      />
      <ToolStatus toolCalls={toolCalls} isRunning={isRunning} />
      {chart && (
        <>
          <ReportingChart chart={chart} />
          {answer && <Markdown>{answer}</Markdown>}
          <CodeDetails code={findCode(toolCalls)} />
        </>
      )}
    </>
  );
}

function findChart(toolCalls: ToolCallInfo[]): Chart | undefined {
  const call = toolCalls.findLast(
    ({ name, status }) => name === 'renderChart' && status === 'complete',
  );
  return reportingChartSchema.safeParse(call?.args).data;
}

function findCode(toolCalls: ToolCallInfo[]): string | undefined {
  return toolCalls
    .map((call) => getArgument(call, 'code'))
    .findLast((code) => typeof code === 'string');
}

function findAnswer(messages: Message[]): string | undefined {
  return messages.findLast(
    (message) => message.role === 'assistant' && Boolean(message.content),
  )?.content as string | undefined;
}
