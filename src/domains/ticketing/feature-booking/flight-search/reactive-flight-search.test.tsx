import { page } from 'vitest/browser';

import { mockFlightApi } from '../../../../testing/mock-flight-api';
import { renderRoute } from '../../../../testing/render-route';
import { ReactiveFlightSearch } from './reactive-flight-search';

describe('ReactiveFlightSearch', () => {
  it('searches while typing, without a click', async () => {
    const queries = mockFlightApi();
    await renderRoute(ReactiveFlightSearch);

    await page.getByLabelText('From:').fill('Paris');
    await page.getByLabelText('To:').fill('London');

    const headings = page.getByRole('heading', { name: 'Paris - London' });
    await expect.element(headings).toHaveLength(3);
    expect(queries).toContain('?from=Paris&to=London');
  });
});
