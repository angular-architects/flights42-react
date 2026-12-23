import type { ReactNode } from 'react';

import { AssistantChat } from '../domains/shared/ui-assistant/assistant-chat';
import { useAssistantStore } from '../domains/shared/ui-assistant/assistant-store';
import { usePlanningAgentStore } from '../domains/ticketing/ai/planning-agent-store';
import { useTicketingAgentStore } from '../domains/ticketing/ai/ticketing-agent-store';
import { useTravelRefinementAgentStore } from '../domains/ticketing/feature-travel-planner/travel-refinement-agent-store';

interface AssistantProps {
  children: ReactNode;
}

export function Assistant({ children }: AssistantProps) {
  const ticketingStore = useTicketingAgentStore();
  const planningStore = usePlanningAgentStore();
  const refinementStore = useTravelRefinementAgentStore();
  const chat = useAssistantStore((state) => state.chat);

  return (
    <>
      {children}
      {chat === 'ticketing' && (
        <AssistantChat store={ticketingStore} planningStore={planningStore} />
      )}
      {chat === 'travelRefinement' && (
        <AssistantChat
          store={refinementStore}
          greeting="Do you want to refine your travel plan?"
        />
      )}
    </>
  );
}
