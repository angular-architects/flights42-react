import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFormState } from 'react-hook-form';

import styles from './travel-planner-page.module.css';
import {
  initialTravelRequest,
  type TravelRequest,
  travelRequestSchema,
} from './travel-request';

interface TravelRequestFormProps {
  isRunning: boolean;
  onSubmit: (request: TravelRequest) => void;
  onStop: () => void;
}

export function TravelRequestForm({
  isRunning,
  onSubmit,
  onStop,
}: TravelRequestFormProps) {
  const { register, control, handleSubmit } = useForm({
    resolver: zodResolver(travelRequestSchema),
    defaultValues: initialTravelRequest,
    mode: 'onChange',
  });
  const { isValid } = useFormState({ control });

  return (
    <form className={styles.plannerForm} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.formGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>From</span>
          <input {...register('from')} placeholder="e.g. Graz" />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>To</span>
          <input {...register('to')} placeholder="e.g. Rome" />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Duration</span>
          <select {...register('duration')}>
            <option value="1">1 day</option>
            <option value="2">2 days</option>
            <option value="3">3 days</option>
          </select>
        </label>
        <label className={`${styles.field} ${styles.fieldWide}`}>
          <span className={styles.fieldLabel}>Preferences</span>
          <textarea
            {...register('preferences')}
            rows={3}
            placeholder="e.g. budget hotel, evening departures, 5 stars, stopover in Vienna for dinner ..."
          />
        </label>
      </div>
      <div className={styles.formActions}>
        <button className="btn-primary" disabled={!isValid || isRunning}>
          Generate Travel Plan
        </button>
        {isRunning && (
          <button type="button" onClick={onStop}>
            Stop
          </button>
        )}
      </div>
    </form>
  );
}
