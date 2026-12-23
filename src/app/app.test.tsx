import { EventType } from '@ag-ui/client';
import { A2UI_ACTIVITY_TYPE } from '@standard_ui/ag-ui';
import { http, HttpResponse } from 'msw';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';

import { TICKETING_CATALOG_ID } from '../a2ui-catalog/catalog-id';
import { config } from '../domains/shared/util-common/config';
import {
  type AgentTurn,
  mockAgent,
  textMessage,
  toolCall,
} from '../testing/agui-mock';
import { mockFlightApi } from '../testing/mock-flight-api';
import { mockServer } from '../testing/mock-server';
import { createAgents } from './agents';
import { App } from './app';
import { router } from './router';

async function openApp(url: string) {
  mockFlightApi();
  mockServer.use(
    http.get(`${config.baseUrl}/passenger`, () => HttpResponse.json([])),
    http.get(`${config.aiServerUrl}/info`, () =>
      HttpResponse.json({ name: 'Test', dashboardCaching: true }),
    ),
  );
  await router.navigate(url);
  await render(<App agents={createAgents()} />);
}

async function ask(question: string) {
  await page.getByRole('button', { name: '💬 Assistant' }).click();
  await page.getByLabelText('Message').fill(question);
  await userEvent.keyboard('{Enter}');
}

describe('App with a mocked AI server', () => {
  it('shows the answer of the agent', async () => {
    const inputs = mockAgent('ticketingAgent', [textMessage('Hello there')]);
    await openApp('/ticketing/booking/summary');

    await ask('Hi agent');

    await expect.element(page.getByText('Hello there')).toBeVisible();
    expect(inputs[0]?.messages.at(-1)?.content).toBe('Hi agent');
  });

  it('runs a client tool, navigates and reports the result', async () => {
    const inputs = mockAgent('ticketingAgent', [
      toolCall('findFlights', { from: 'Paris', to: 'London' }),
      textMessage('Here are your flights'),
    ]);
    await openApp('/ticketing/booking/summary');

    await ask('Flights from Paris to London');

    await expect.element(page.getByText('Here are your flights')).toBeVisible();
    const headings = page.getByRole('heading', { name: 'Paris - London' });
    await expect.element(headings).toHaveLength(3);
    expect(inputs).toHaveLength(2);
    expect(inputs[1]?.messages.at(-1)).toMatchObject({
      role: 'tool',
      content: '{"ok":true}',
    });
  });

  it('renders a widget without a follow-up run', async () => {
    const flight = {
      id: 7,
      from: 'Graz',
      to: 'Rome',
      date: '2030-01-01T10:00:00Z',
      delay: 0,
    };
    const inputs = mockAgent('ticketingAgent', [
      toolCall('flightWidget', { flight, status: 'booked' }),
    ]);
    await openApp('/ticketing/booking/summary');

    await ask('Did I book Rome?');

    await page.getByRole('link', { name: 'Check in' }).click();
    await expect.element(page.getByLabelText('Ticket Id')).toHaveValue('7');
    expect(inputs).toHaveLength(1);
  });

  it('renders an A2UI dashboard whose button checks in', async () => {
    const inputs = mockAgent('dashboardAgent', [createDashboard()]);
    await openApp('/dashboard');

    await page.getByLabelText('Prompt').fill('My flights');
    await page.getByRole('button', { name: 'Generate' }).click();

    await expect
      .element(page.getByLabelText('Boarding pass for flight 42'))
      .toBeVisible();
    await page.getByRole('button', { name: 'Check in now' }).click();
    await expect.element(page.getByLabelText('Ticket Id')).toHaveValue('42');
    expect(inputs).toHaveLength(1);
    expect(inputs[0]?.forwardedProps).toMatchObject({ preventCaching: false });
  });
});

function createDashboard(): AgentTurn {
  const surfaceId = 'dashboard';
  const ticket = {
    id: 42,
    from: 'Graz',
    to: 'Rome',
    date: '2030-01-01T10:00:00Z',
  };
  const checkIn = { '@call': 'checkIn', args: { flightId: 42 } };
  const components = [
    { id: 'root', component: 'Column', children: ['ticket', 'button'] },
    { id: 'ticket', component: 'TicketWidget', ticket },
    {
      id: 'button',
      component: 'Button',
      child: 'label',
      action: { functionCall: checkIn },
    },
    { id: 'label', component: 'Text', text: 'Check in now' },
  ];

  return [
    {
      type: EventType.ACTIVITY_SNAPSHOT,
      messageId: 'dashboard-activity',
      activityType: A2UI_ACTIVITY_TYPE,
      replace: true,
      content: {
        a2ui_operations: [
          {
            version: '1.0',
            createSurface: { surfaceId, catalogId: TICKETING_CATALOG_ID },
          },
          { version: '1.0', updateComponents: { surfaceId, components } },
        ],
      },
    },
  ];
}
