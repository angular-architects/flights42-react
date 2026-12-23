import { useEffect, useRef } from 'react';

export function useDebouncedCallback(callback: () => void, delayMs: number) {
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(callback, delayMs);
  };
}
