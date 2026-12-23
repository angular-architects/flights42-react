import { useState } from 'react';

import { ClickWithWarning } from '../../domains/shared/ui-common/click-with-warning';
import {
  type Column,
  DataTable,
} from '../../domains/shared/ui-common/data-table';
import { Modal } from '../../domains/shared/ui-common/modal';
import {
  type Tab,
  TabbedPane,
} from '../../domains/shared/ui-common/tabbed-pane';
import { Tooltip } from '../../domains/shared/ui-common/tooltip';
import { formatDateTime } from '../../domains/shared/util-common/date-utils';
import type { FlightInfo } from '../../domains/ticketing/data/flight';
import styles from './about.module.css';

const flights: FlightInfo[] = [
  {
    id: 1,
    from: 'Hamburg',
    to: 'Berlin',
    date: '2025-02-01T17:00+01:00',
    delay: 0,
  },
  {
    id: 2,
    from: 'Hamburg',
    to: 'Frankfurt',
    date: '2025-02-01T17:30+01:00',
    delay: 0,
  },
  {
    id: 3,
    from: 'Hamburg',
    to: 'Mallorca',
    date: '2025-02-01T17:45+01:00',
    delay: 0,
  },
];

const columns: Column<FlightInfo>[] = [
  { field: 'id', title: 'Flight Id' },
  { field: 'from', title: 'From' },
  { field: 'to', title: 'To' },
  {
    field: 'date',
    title: 'Departure Date',
    render: (flight) => formatDateTime(flight.date),
  },
];

const tabs: Tab[] = [
  { title: 'Upcoming Flights', content: <p>No upcoming flights!</p> },
  { title: 'Operated Flights', content: <p>No operated flights!</p> },
  { title: 'Cancelled Flights', content: <p>No cancelled flights!</p> },
];

export function About() {
  const [activeTab, setActiveTab] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className={styles.about}>
      <h1>About</h1>

      <TabbedPane
        tabs={tabs}
        activeIndex={activeTab}
        onActivate={setActiveTab}
      />

      <div className="btn-row">
        <button type="button" onClick={() => setActiveTab(1)}>
          Activate 2nd tab
        </button>
        <ClickWithWarning onConfirm={() => console.debug('delete ...')}>
          Delete All!
        </ClickWithWarning>
        <button type="button" onClick={() => setIsDialogOpen(true)}>
          Show Dialog
        </button>
      </div>

      <div>
        <Tooltip content="Click here to book the flight">
          <button type="button">Book Flight</button>
        </Tooltip>
      </div>

      <div>
        <Tooltip
          content={
            <>
              <h4>Tooltip!</h4>
              <p>Important Information!</p>
            </>
          }>
          <input placeholder="Passenger Name" aria-label="Passenger Name" />
        </Tooltip>
      </div>

      <DataTable rows={flights} columns={columns} />

      {isDialogOpen && (
        <Modal onClose={() => setIsDialogOpen(false)}>
          <h2>Message</h2>
          <p>Hello from About Component!</p>
          <button type="button" onClick={() => setIsDialogOpen(false)}>
            Close
          </button>
        </Modal>
      )}
    </div>
  );
}
