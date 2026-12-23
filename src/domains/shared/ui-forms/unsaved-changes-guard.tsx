import { useBlocker } from 'react-router';

import { ConfirmDialog } from '../ui-common/confirm-dialog';

interface UnsavedChangesGuardProps {
  isDirty: boolean;
}

export function UnsavedChangesGuard({ isDirty }: UnsavedChangesGuardProps) {
  const blocker = useBlocker(isDirty);

  if (blocker.state !== 'blocked') {
    return null;
  }
  return (
    <ConfirmDialog
      message="Do you really want to leave without saving?"
      onConfirm={() => blocker.proceed()}
      onCancel={() => blocker.reset()}
    />
  );
}
