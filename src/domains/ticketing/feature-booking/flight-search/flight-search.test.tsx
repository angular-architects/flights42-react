import { page } from 'vitest/browser';

import { mockFlightApi } from '../../../../testing/mock-flight-api';
import { renderRoute } from '../../../../testing/render-route';
import { useFlightStore } from '../../data/flight-store';
import { FlightSearch } from './flight-search';

describe('FlightSearch', () => {
  let queries: string[];
  const searchButton = page.getByRole('button', { name: 'Search' });

  beforeEach(async () => {
    queries = mockFlightApi();
    await renderRoute(FlightSearch);
  });

  it('disables the search button without from and to', async () => {
    await page.getByLabelText('From:').fill('');
    await page.getByLabelText('To:').fill('');

    await expect.element(searchButton).toBeDisabled();
  });

  it('searches for flights after a click on the button', async () => {
    await page.getByLabelText('From:').fill('Paris');
    await page.getByLabelText('To:').fill('London');
    expect(queries).not.toContain('?from=Paris&to=London');

    await searchButton.click();

    const headings = page.getByRole('heading', { name: 'Paris - London' });
    await expect.element(headings).toHaveLength(3);
    expect(queries).toContain('?from=Paris&to=London');
  });

  it('puts a selected flight into the basket', async () => {
    await page.getByLabelText('From:').fill('Paris');
    await page.getByLabelText('To:').fill('London');
    await searchButton.click();
    await page.getByRole('button', { name: 'Select' }).first().click();

    expect(useFlightStore.getState().basket).toEqual({ 1: true });
  });
});
