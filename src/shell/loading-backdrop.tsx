import { useNavigation } from 'react-router';

export function LoadingBackdrop() {
  const navigation = useNavigation();

  if (navigation.state === 'idle') {
    return null;
  }
  return (
    <div className="loading-backdrop" aria-busy="true" aria-live="polite">
      <div className="spinner" role="status" aria-label="Loading" />
    </div>
  );
}
