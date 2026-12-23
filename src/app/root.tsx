import { Toaster } from 'sonner';

import { AssistantChat } from '../domains/shared/ui-assistant/assistant-chat';
import { Layout } from '../shell/layout';
import { AgentTools } from './agent-tools';

export function Root() {
  return (
    <>
      <AgentTools />
      <Layout />
      <AssistantChat />
      <Toaster position="bottom-center" />
    </>
  );
}
