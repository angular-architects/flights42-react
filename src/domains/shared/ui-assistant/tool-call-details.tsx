import type { ToolCallInfo } from '../util-copilotkit/tool-calls';
import styles from './tool-call-details.module.css';

interface ToolCallDetailsProps {
  title: string;
  toolCalls: ToolCallInfo[];
  onClose: () => void;
}

export function ToolCallDetails({
  title,
  toolCalls,
  onClose,
}: ToolCallDetailsProps) {
  return (
    <div className={styles.layer} role="dialog" aria-label={title}>
      <header className={styles.header}>
        <h2>{title}</h2>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </header>
      <ol className={styles.list}>
        {toolCalls.map((toolCall) => (
          <li
            key={toolCall.id}
            className={styles.item}
            data-status={toolCall.status}>
            <div className={styles.itemHead}>
              <span className={styles.name}>{toolCall.name}</span>
              <span className={styles.status}>{toolCall.status}</span>
            </div>
            <pre className={styles.args}>{formatArgs(toolCall.args)}</pre>
          </li>
        ))}
      </ol>
    </div>
  );
}

function formatArgs(args: unknown): string {
  return typeof args === 'string' ? args : JSON.stringify(args, null, 2);
}
