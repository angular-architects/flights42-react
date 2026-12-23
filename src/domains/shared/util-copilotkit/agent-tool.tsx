import {
  type ReactFrontendTool,
  useFrontendTools,
} from '@copilotkit/react-core';
import type { ComponentType } from 'react';
import type { z } from 'zod';

const TERMINAL_TOOL_HINT = `

Calling this tool ENDS your turn — the agent is not invoked again afterwards. Do all data gathering and other tool calls BEFORE it, and emit it (together with any other end-of-turn widgets) as the LAST tool calls of the turn.`;

export type AgentTool = ReactFrontendTool;

interface ToolConfig<Schema extends z.ZodObject> {
  name: string;
  description: string;
  parameters: Schema;
  followUp?: boolean;
  handler: (args: z.infer<Schema>) => Promise<unknown>;
}

interface WidgetConfig<Schema extends z.ZodObject> {
  name: string;
  description: string;
  parameters: Schema;
  component: ComponentType<Partial<z.infer<Schema>>>;
}

export function createTool<Schema extends z.ZodObject>({
  description,
  followUp = true,
  ...tool
}: ToolConfig<Schema>): AgentTool {
  return {
    ...tool,
    followUp,
    description: followUp ? description : description + TERMINAL_TOOL_HINT,
  } as unknown as AgentTool;
}

export function createWidget<Schema extends z.ZodObject>({
  description,
  component: Component,
  ...widget
}: WidgetConfig<Schema>): AgentTool {
  return {
    ...widget,
    followUp: false,
    description: description + TERMINAL_TOOL_HINT,
    render: ({ args }) => <Component {...(args as z.infer<Schema>)} />,
  };
}

export function useAgentTools(agentId: string, tools: AgentTool[]): void {
  const agentTools = tools.map((tool) => ({ ...tool, agentId }));
  useFrontendTools(agentTools, [agentTools]);
}
