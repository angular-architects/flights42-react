import { useState } from 'react';

import styles from './reporting-page.module.css';

interface CodeDetailsProps {
  code?: string;
}

export function CodeDetails({ code }: CodeDetailsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className={styles.codeDetails}>
      <div>
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? 'Hide details' : 'Details'}
        </button>
      </div>
      {isOpen && code && (
        <pre className={styles.codeDetailsBlock}>
          <code>{code}</code>
        </pre>
      )}
      {isOpen && !code && (
        <p className={styles.codeDetailsEmpty}>
          No generated JavaScript code found for this run.
        </p>
      )}
    </section>
  );
}
