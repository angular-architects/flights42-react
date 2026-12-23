import {
  useCopilotChatConfiguration,
  useCopilotKit,
} from '@copilotkit/react-core';
import { useState } from 'react';
import { z } from 'zod';

import { useAssistantStore } from '../../../shared/ui-assistant/assistant-store';
import { createWidget } from '../../../shared/util-copilotkit/agent-tool';
import { resetAgent } from '../../../shared/util-copilotkit/create-agent';
import { useSendMessage } from '../../../shared/util-copilotkit/use-send-message';
import { buildExecutionMessage } from '../plan/execution-message';
import type { PlanStepAction } from '../plan/plan-model';
import { usePlanStore } from '../plan/plan-store';
import { TICKETING_AGENT } from '../ticketing-agent-store';
import styles from './plan-widget.module.css';

const labels: Record<PlanStepAction, string> = {
  book: 'Book',
  cancel: 'Cancel',
  other: 'Step',
};

function PlanWidget() {
  const { copilotkit } = useCopilotKit();
  const chat = useCopilotChatConfiguration();
  const sendMessage = useSendMessage();
  const setMode = useAssistantStore((state) => state.setMode);
  const [{ title, steps }] = useState(() => usePlanStore.getState());

  function execute() {
    const planningAgent = chat && copilotkit.getAgent(chat.agentId);
    const ticketingAgent = copilotkit.getAgent(TICKETING_AGENT);
    if (!planningAgent || !ticketingAgent) {
      return;
    }
    resetAgent(planningAgent);
    setMode('execution');
    void sendMessage(ticketingAgent, buildExecutionMessage(steps), {
      role: 'developer',
    });
  }

  return (
    <div className={styles.planCard}>
      <div className={styles.planHeader}>
        <span className={styles.planBadge}>Plan</span>
        {title && <h3 className={styles.planTitle}>{title}</h3>}
      </div>

      {steps.length === 0 && <p className={styles.planEmpty}>No steps yet.</p>}
      <ol className={styles.planSteps}>
        {steps.map((step) => (
          <li key={step.id} className={styles.planStep}>
            <span className={styles.stepKind} data-kind={step.action}>
              {labels[step.action]} {step.flightId && `#${step.flightId}`}
            </span>
            {step.description}
          </li>
        ))}
      </ol>

      <div className={styles.planActions}>
        <button
          type="button"
          className="btn-primary"
          disabled={steps.length === 0}
          onClick={execute}>
          Execute
        </button>
      </div>
    </div>
  );
}

export const planWidget = createWidget({
  name: 'planWidget',
  description: `
    Renders the current co-plan. The plan itself is held in the client-side
    PlanStore and edited through the plan tools (setPlan, addPlanStep,
    removePlanStep, updatePlanStep, movePlanStep, swapPlanSteps, reversePlan,
    clearPlan).
    This widget takes NO arguments — the client snapshots the plan from that
    store at the moment the widget is rendered. Call it whenever the plan changes
    (the initial draft and after every edit) so the user sees the updated plan;
    each card freezes the plan as it was at that moment. The widget renders an
    "Execute" button.`,
  parameters: z.object({}),
  component: PlanWidget,
});
