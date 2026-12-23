import type { Message } from '@ag-ui/client';

import { PromptForm } from '../../shared/ui-assistant/prompt-form';
import { ToolStatus } from '../../shared/ui-assistant/tool-status';
import { Markdown } from '../../shared/ui-common/markdown';
import { useAgentTools } from '../../shared/util-copilotkit/agent-tool';
import { resetAgent } from '../../shared/util-copilotkit/create-agent';
import {
  collectToolCalls,
  getArgument,
  type ToolCallInfo,
} from '../../shared/util-copilotkit/tool-calls';
import { useAgentSnapshot } from '../../shared/util-copilotkit/use-agent-snapshot';
import { useSendMessage } from '../../shared/util-copilotkit/use-send-message';
import { CodeDetails } from './code-details';
import { examplePrompts } from './example-prompts';
import {
  renderChartTool,
  type ReportingChart as Chart,
  reportingChartSchema,
} from './render-chart.tool';
import { ReportingChart } from './reporting-chart';

const REPORTING_AGENT = 'reportingAgent';
const tools = [renderChartTool];

export function ReportingPage() {
  useAgentTools(REPORTING_AGENT, tools);
  const { agent, messages, isRunning } = useAgentSnapshot(REPORTING_AGENT);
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
    ({ name, status }) =>
      name === renderChartTool.name && status === 'complete',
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
