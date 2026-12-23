import { type MouseEvent, type ReactNode, useState } from 'react';

import { ConfirmDialog } from './confirm-dialog';

interface ClickWithWarningProps {
  children: ReactNode;
  warning?: string;
  onConfirm: () => void;
}

export function ClickWithWarning({
  children,
  warning = 'Are you sure?',
  onConfirm,
}: ClickWithWarningProps) {
  const [isAsking, setIsAsking] = useState(false);

  function handleClick(event: MouseEvent) {
    if (event.shiftKey) {
      onConfirm();
    } else {
      setIsAsking(true);
    }
  }

  return (
    <>
      <button type="button" className="btn-danger" onClick={handleClick}>
        {children}
      </button>
      {isAsking && (
        <ConfirmDialog
          message={warning}
          onCancel={() => setIsAsking(false)}
          onConfirm={() => {
            setIsAsking(false);
            onConfirm();
          }}
        />
      )}
    </>
  );
}
