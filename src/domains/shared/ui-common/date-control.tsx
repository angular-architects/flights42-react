import { format, isValid, parse } from 'date-fns';
import { useState } from 'react';

import styles from './date-control.module.css';

const DATE_FORMAT = 'dd.MM.yyyy';
const TIME_FORMAT = 'HH:mm';

interface DateTimeParts {
  date: string;
  time: string;
}

interface DateControlProps {
  value: string;
  onChange: (value: string) => void;
}

export function DateControl({ value, onChange }: DateControlProps) {
  const [draft, setDraft] = useState<DateTimeParts | null>(null);
  const parts = draft ?? toParts(value);

  function update(change: Partial<DateTimeParts>) {
    const next = { ...parts, ...change };
    setDraft(next);
    onChange(toIsoString(next));
  }

  function discardValidDraft() {
    if (value) {
      setDraft(null);
    }
  }

  return (
    <div className={styles.dateControl} onBlur={discardValidDraft}>
      <input
        type="text"
        className={styles.dateField}
        placeholder={DATE_FORMAT}
        aria-label="Date"
        value={parts.date}
        onChange={(event) => update({ date: event.target.value })}
      />
      <input
        type="text"
        className={styles.timeField}
        placeholder={TIME_FORMAT}
        aria-label="Time"
        value={parts.time}
        onChange={(event) => update({ time: event.target.value })}
      />
    </div>
  );
}

function toParts(value: string): DateTimeParts {
  const date = new Date(value);
  if (!isValid(date)) {
    return { date: '', time: '' };
  }
  return { date: format(date, DATE_FORMAT), time: format(date, TIME_FORMAT) };
}

function toIsoString({ date, time }: DateTimeParts): string {
  const result = parse(
    `${date} ${time}`,
    `${DATE_FORMAT} ${TIME_FORMAT}`,
    new Date(),
  );
  return isValid(result) ? result.toISOString() : '';
}
