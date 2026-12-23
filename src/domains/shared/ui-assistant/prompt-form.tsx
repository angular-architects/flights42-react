import { type ReactNode, useState } from 'react';

import styles from './prompt-form.module.css';

interface PromptFormProps {
  placeholder: string;
  examplePrompts: string[];
  isRunning: boolean;
  onSubmit: (prompt: string) => void;
  children?: ReactNode;
}

export function PromptForm({
  placeholder,
  examplePrompts,
  isRunning,
  onSubmit,
  children,
}: PromptFormProps) {
  const [prompt, setPrompt] = useState('');

  function submit(text: string) {
    setPrompt(text);
    if (text.trim()) {
      onSubmit(text.trim());
    }
  }

  return (
    <form
      className={styles.promptForm}
      onReset={() => setPrompt('')}
      onSubmit={(event) => {
        event.preventDefault();
        submit(prompt);
      }}>
      <textarea
        className="form-control"
        rows={5}
        aria-label="Prompt"
        placeholder={placeholder}
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
      />
      <div className={styles.actions}>
        <button className="btn-primary" disabled={isRunning}>
          Generate
        </button>
        {examplePrompts.map((example, index) => (
          <button
            key={example}
            type="button"
            disabled={isRunning}
            onClick={() => submit(example)}>
            Example #{index + 1}
          </button>
        ))}
        {children}
      </div>
    </form>
  );
}
