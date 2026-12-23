import { type MouseEvent, type ReactNode, useState } from 'react';
import { createPortal } from 'react-dom';

import styles from './tooltip.module.css';

interface Position {
  left: number;
  top: number;
}

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
}

export function Tooltip({ content, children }: TooltipProps) {
  const [position, setPosition] = useState<Position | null>(null);

  function show(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({ left: rect.left + rect.width / 2, top: rect.top - 8 });
  }

  return (
    <span
      className={styles.host}
      onMouseEnter={show}
      onMouseLeave={() => setPosition(null)}>
      {children}
      {content &&
        position &&
        createPortal(
          <div role="tooltip" className={styles.tooltip} style={position}>
            {content}
          </div>,
          document.body,
        )}
    </span>
  );
}
