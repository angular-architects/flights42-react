import type { ReactNode } from 'react';

import styles from './assistant-chat.module.css';

interface ChatBubbleProps {
  isUser?: boolean;
  children: ReactNode;
}

export function ChatBubble({ isUser = false, children }: ChatBubbleProps) {
  return (
    <article className={styles.message}>
      <div className={styles.avatar}>{isUser ? '💬' : '🤖'}</div>
      <div className={styles.bubble}>{children}</div>
    </article>
  );
}
