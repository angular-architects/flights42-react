import { useEffect, useState } from 'react';

import { resetAgent } from '../../shared/util-copilotkit/create-agent';
import { useSendMessage } from '../../shared/util-copilotkit/use-send-message';
import type { TicketInfo } from '../data/ticket-info';
import { useCheckinAgentStore } from './checkin-agent-store';
import { fileToBase64Image } from './file-utils';

export type ScanStatus =
  'idle' | 'uploading' | 'analyzing' | 'filled' | 'error';

export function useCheckinScan() {
  const sendMessage = useSendMessage();
  const [status, setStatus] = useState<ScanStatus>('idle');
  const [ticket, setTicket] = useState<TicketInfo>({});

  function handleExtracted(extracted: TicketInfo) {
    setTicket(extracted);
    setStatus('filled');
  }

  const { agent } = useCheckinAgentStore(handleExtracted);

  useEffect(() => () => agent.abortRun(), [agent]);

  async function analyze(file: File) {
    resetAgent(agent);
    const { threadId } = agent;
    setTicket({});
    setStatus('uploading');

    try {
      const { base64, mimeType } = await fileToBase64Image(file);
      setStatus('analyzing');
      await sendMessage(agent, [
        {
          type: 'text',
          text: 'Here is my ticket or ID document. Please extract the relevant fields.',
        },
        {
          type: 'image',
          source: { type: 'data', value: base64, mimeType },
        },
      ]);
    } catch {
      setStatus('error');
      return;
    }

    if (agent.threadId === threadId) {
      setStatus((current) => (current === 'analyzing' ? 'error' : current));
    }
  }

  return { status, ticket, analyze };
}
