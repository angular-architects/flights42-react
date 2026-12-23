import '../styles/global.css';

import { queryClient } from '../domains/shared/util-common/query-client';
import { useFlightStore } from '../domains/ticketing/data/flight-store';
import { mockServer } from './mock-server';

beforeAll(() => mockServer.start({ quiet: true, onUnhandledFrame: 'error' }));

beforeEach(() => {
  queryClient.clear();
  useFlightStore.setState(useFlightStore.getInitialState(), true);
});

afterEach(() => mockServer.resetHandlers());

afterAll(() => mockServer.stop());
