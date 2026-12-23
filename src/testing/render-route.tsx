import { QueryClientProvider } from '@tanstack/react-query';
import type { ComponentType } from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { render } from 'vitest-browser-react';

import { queryClient } from '../domains/shared/util-common/query-client';

export function renderRoute(Component: ComponentType, path = '/', url = path) {
  const router = createMemoryRouter([{ path, Component }], {
    initialEntries: [url],
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}
