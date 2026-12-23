import { z } from 'zod';

import { Markdown } from '../ui-common/markdown';
import { createWidget } from '../util-copilotkit/agent-tool';

const messageWidgetSchema = z.object({
  text: z.string().describe('Markdown-formatted text to show to the user'),
});

type MessageWidgetProps = Partial<z.infer<typeof messageWidgetSchema>>;

function MessageWidget({ text = '' }: MessageWidgetProps) {
  return <Markdown>{text}</Markdown>;
}

export const messageWidget = createWidget({
  name: 'messageWidget',
  description: `
    Renders a textual message to the user as Markdown.
    Call this to give your natural-language answer; it can be combined with
    other widget tools in the same turn (call it first).
  `,
  parameters: messageWidgetSchema,
  component: MessageWidget,
});
