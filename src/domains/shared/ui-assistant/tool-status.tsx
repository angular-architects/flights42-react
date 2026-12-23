import { useState } from 'react';

import {
  getCurrentStatus,
  type ToolCallInfo,
} from '../util-copilotkit/tool-calls';
import { ToolCallDetails } from './tool-call-details';
import styles from './tool-status.module.css';
import { WaitIndicator } from './wait-indicator';

interface ToolStatusProps {
  toolCalls: ToolCallInfo[];
  isRunning: boolean;
}

export function ToolStatus({ toolCalls, isRunning }: ToolStatusProps) {
  const [showDetails, setShowDetails] = useState(false);

  if (!isRunning && toolCalls.length === 0) {
    return null;
  }

  return (
    <>
      <div className={styles.toolStatus}>
        <span className={styles.text}>
          {getCurrentStatus(toolCalls, isRunning)}
        </span>
        {isRunning && <WaitIndicator />}
        {toolCalls.length > 0 && (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setShowDetails(!showDetails)}>
            {showDetails ? 'Less' : 'More'}
          </button>
        )}
      </div>
      {showDetails && toolCalls.length > 0 && (
        <ToolCallDetails
          title="Tool calls"
          toolCalls={toolCalls}
          onClose={() => setShowDetails(false)}
        />
      )}
    </>
  );
}
