import { format, isValid, subMinutes } from 'date-fns';

import type { Ticket } from '../../../../a2ui-catalog/ticket-widget-schema';
import { TicketBarcode } from './ticket-barcode';
import { TicketLogo } from './ticket-logo';
import { TicketQr } from './ticket-qr';
import styles from './ticket-widget.module.css';

const GATE = 'B7';
const SEAT = '14A';
const BOARDING_OFFSET_MINUTES = 30;

interface TicketWidgetProps {
  ticket: Ticket;
}

export function TicketWidget({ ticket }: TicketWidgetProps) {
  const { id, from, to, delay = 0 } = ticket;
  const departure = new Date(ticket.date);
  const boarding = subMinutes(departure, BOARDING_OFFSET_MINUTES);

  return (
    <div className={styles.container}>
      <section
        className={styles.ticket}
        aria-label={`Boarding pass for flight ${id}`}>
        <div className={styles.mainStub}>
          <header className={styles.ticketHeader}>
            <TicketLogo />
            <span className={styles.ticketClass}>BOARDING PASS</span>
          </header>

          <div className={styles.route}>
            <div className={styles.city}>
              <span className={styles.cityName}>{from}</span>
              <span className={styles.cityLabel}>FROM</span>
            </div>
            <div className={styles.plane} aria-hidden="true">
              <svg viewBox="0 0 48 16">
                <line
                  y1="8"
                  x2="40"
                  y2="8"
                  stroke="currentColor"
                  strokeDasharray="2 2"
                />
                <path d="M44 8 L32 2 L34 8 L32 14 Z" fill="currentColor" />
              </svg>
            </div>
            <div className={`${styles.city} ${styles.cityRight}`}>
              <span className={styles.cityName}>{to}</span>
              <span className={styles.cityLabel}>TO</span>
            </div>
          </div>

          <dl className={styles.meta}>
            <MetaCell
              label="Date"
              value={formatDate(departure, 'yyyy-MM-dd')}
            />
            <MetaCell label="Boarding" value={formatDate(boarding, 'HH:mm')} />
            <MetaCell label="Gate" value={GATE} />
            <MetaCell label="Seat" value={SEAT} />
          </dl>

          {delay > 0 && (
            <p className={styles.delayBadge}>Delayed by {delay} min</p>
          )}
          <div className={styles.barcodeWrap}>
            <TicketBarcode seed={`FL-${id}-${from}-${to}`} />
          </div>
        </div>

        <div className={styles.perforation} aria-hidden="true" />

        <div className={styles.boardingStub}>
          <dl className={styles.stubMeta}>
            <MetaCell label="Flight" value={`FL${id}`} />
            <MetaCell label="Seat" value={SEAT} />
          </dl>
          <div className={styles.qrWrap}>
            <TicketQr seed={`FL${id}|${SEAT}`} />
          </div>
        </div>
      </section>
    </div>
  );
}

interface MetaCellProps {
  label: string;
  value: string;
}

function MetaCell({ label, value }: MetaCellProps) {
  return (
    <div className={styles.metaCell}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function formatDate(date: Date, pattern: string): string {
  return isValid(date) ? format(date, pattern) : '';
}
