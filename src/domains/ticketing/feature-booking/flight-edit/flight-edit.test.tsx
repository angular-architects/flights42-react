import { page } from 'vitest/browser';

import { mockFlightApi } from '../../../../testing/mock-flight-api';
import { renderRoute } from '../../../../testing/render-route';
import { FlightEdit } from './flight-edit';

describe('FlightEdit', () => {
  beforeEach(async () => {
    mockFlightApi();
    await renderRoute(FlightEdit, '/flight-edit/:id', '/flight-edit/42');
  });

  it('shows the flight of the route', async () => {
    await expect.element(page.getByLabelText('ID')).toHaveValue(42);
    await expect.element(page.getByLabelText('From')).toHaveValue('Paris');
  });

  it('reports an invalid city', async () => {
    await page.getByLabelText('From').fill('Atlantis');

    await expect.element(page.getByRole('alert').first()).toBeVisible();
  });
});
