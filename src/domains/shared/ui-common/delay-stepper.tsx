import styles from './delay-stepper.module.css';

const STEP = 15;

interface DelayStepperProps {
  value: number;
  disabled?: boolean;
  onChange: (value: number) => void;
}

export function DelayStepper({ value, disabled, onChange }: DelayStepperProps) {
  if (disabled) {
    return <div className={styles.delay}>No Delay!</div>;
  }

  return (
    <>
      <div className={styles.delay}>{value}</div>
      <div className="btn-row">
        <button type="button" onClick={() => onChange(value + STEP)}>
          +15 Minutes
        </button>
        <button
          type="button"
          onClick={() => onChange(Math.max(value - STEP, 0))}>
          -15 Minutes
        </button>
      </div>
    </>
  );
}
