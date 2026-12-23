import { http, HttpResponse } from 'msw';

import { config } from '../domains/shared/util-common/config';
import { createTestFlight } from './create-test-flight';
import { mockServer } from './mock-server';

export function mockFlightApi(): string[] {
  const queries: string[] = [];

  mockServer.use(
    http.get(`${config.baseUrl}/flight`, ({ request }) => {
      const { search, searchParams } = new URL(request.url);
      queries.push(search);

      const id = searchParams.get('id');
      if (id) {
        return HttpResponse.json(createTestFlight(Number(id)));
      }
      const isTestRoute = searchParams.get('from') === 'Paris';
      const ids = isTestRoute ? [1, 2, 3] : [];
      return HttpResponse.json(ids.map(createTestFlight));
    }),
  );

  return queries;
}
