import { useMutation } from '@tanstack/react-query';

import { formatDateTime } from '../../../shared/util-common/date-utils';
import { queryClient } from '../../../shared/util-common/query-client';
import {
  type BookingResult,
  bookingsQuery,
  type PaymentMethod,
} from '../../data/booking-client';
import styles from './flight-action-card.module.css';

const paymentLabels: Record<PaymentMethod, string> = {
  creditCard: 'Credit card',
  miles: 'Bonus miles',
};

interface FlightActionCardProps {
  title: string;
  flightId?: number;
  isComplete: boolean;
  result?: BookingResult;
  undoAction: (flightId: number) => Promise<BookingResult>;
}

export function FlightActionCard({
  title,
  flightId,
  isComplete,
  result,
  undoAction,
}: FlightActionCardProps) {
  const undo = useMutation({
    mutationFn: undoAction,
    onSettled: () => queryClient.invalidateQueries(bookingsQuery),
  });
  const latest = undo.data ?? result;
  const flight = latest?.ok ? latest.flight : undefined;
  const isDeclined = !latest?.ok && latest?.code === 'USER_CANCELLED';

  function getStatus(): string {
    if (undo.isPending) {
      return 'Undoing';
    }
    if (undo.isSuccess && undo.data.ok) {
      return 'Undone';
    }
    if (!isComplete) {
      return 'Started';
    }
    if (isDeclined) {
      return 'Cancelled';
    }
    return latest?.ok && !undo.isError ? 'Success' : 'Failed';
  }

  return (
    <div className={`card ${styles.actionCard}`}>
      <div className={styles.title}>
        {title} {flightId && `#${flightId}`}
      </div>
      {flight && (
        <div className={styles.context}>
          {flight.from} → {flight.to}, {formatDateTime(flight.date)}
        </div>
      )}
      <div>Status: {getStatus()}</div>
      {latest && !latest.ok && !isDeclined && (
        <div className={styles.error}>{latest.result}</div>
      )}
      {undo.isError && <div className={styles.error}>{undo.error.message}</div>}
      {undo.isIdle && result?.ok && result.paymentMethod && (
        <div className={styles.context}>
          Payment: {paymentLabels[result.paymentMethod]}
        </div>
      )}
      {undo.isIdle && result?.ok && flightId && (
        <div>
          <button type="button" onClick={() => undo.mutate(flightId)}>
            Undo
          </button>
        </div>
      )}
    </div>
  );
}
