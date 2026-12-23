import type { Message } from '@ag-ui/client';
import { Fragment, useState } from 'react';

import { ToolCallDetails } from '../../shared/ui-assistant/tool-call-details';
import styles from './travel-workflow-progress.module.css';
import {
  buildPipeline,
  selectProgress,
  selectWorkflowCalls,
} from './workflow-pipeline';

interface TravelWorkflowProgressProps {
  messages: Message[];
  isRunning: boolean;
  hasPlan: boolean;
}

export function TravelWorkflowProgress({
  messages,
  isRunning,
  hasPlan,
}: TravelWorkflowProgressProps) {
  const [showDetails, setShowDetails] = useState(false);

  const progress = selectProgress(messages);
  const toolCalls = selectWorkflowCalls(messages, progress);
  const steps = buildPipeline(progress, isRunning);
  const hasDetails = toolCalls.length > 0;

  if (!isRunning && !hasPlan && !hasDetails) {
    return null;
  }

  return (
    <>
      <div className={styles.stepTrackerRow}>
        <div className={styles.stepTracker}>
          {steps.map((step, index) => (
            <Fragment key={step.id}>
              {index > 0 && (
                <div
                  className={styles.stepConnector}
                  data-done={steps[index - 1]?.state === 'done'}
                />
              )}
              <div className={styles.stepNode} data-state={step.state}>
                <div className={styles.stepIcon}>
                  {step.state === 'done' && '✓'}
                  {step.state === 'active' && (
                    <span className={styles.stepSpinner} />
                  )}
                  {step.state === 'upcoming' && index + 1}
                </div>
                <span className={styles.stepLabel}>{step.label}</span>
              </div>
            </Fragment>
          ))}
        </div>
        <button
          type="button"
          className={styles.stepMoreBtn}
          disabled={!hasDetails}
          onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? 'Less' : 'More'}
        </button>
      </div>
      {showDetails && hasDetails && (
        <ToolCallDetails
          title="Workflow progress"
          toolCalls={toolCalls}
          onClose={() => setShowDetails(false)}
        />
      )}
    </>
  );
}
