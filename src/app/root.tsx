import { useDefaultRenderTool } from '@copilotkit/react-core';
import { useGenerativeUIFunction } from '@copilotkit/react-core/generative-ui';
import { useNavigate } from 'react-router';
import { Toaster } from 'sonner';

import { ticketingUI } from '../domains/ticketing/ai/custom-catalog/ticketing-ui';
import { Layout } from '../shell/layout';
import { Assistant } from './assistant';

export function Root() {
  const navigate = useNavigate();

  useDefaultRenderTool();
  useGenerativeUIFunction(ticketingUI, 'checkIn', ({ flightId }) => {
    void navigate(`/checkin?ticketId=${flightId}`);
  });

  return (
    <>
      <Assistant>
        <Layout />
      </Assistant>
      <Toaster position="bottom-center" />
    </>
  );
}
