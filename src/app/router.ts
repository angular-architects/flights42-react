import { createBrowserRouter, redirect } from 'react-router';

import { useAssistantStore } from '../domains/shared/ui-assistant/assistant-store';
import { requireLogin } from '../domains/shared/util-auth/auth';
import {
  PLANNING_AGENT,
  TICKETING_AGENT,
} from '../domains/ticketing/ai/agent-ids';
import { BookingLayout } from '../domains/ticketing/feature-booking/booking-layout';
import { FlightEdit } from '../domains/ticketing/feature-booking/flight-edit/flight-edit';
import { FlightSearch } from '../domains/ticketing/feature-booking/flight-search/flight-search';
import { ReactiveFlightSearch } from '../domains/ticketing/feature-booking/flight-search/reactive-flight-search';
import { PassengerEdit } from '../domains/ticketing/feature-booking/passenger-edit/passenger-edit';
import { PassengerSearch } from '../domains/ticketing/feature-booking/passenger-search/passenger-search';
import { SummaryPage } from '../domains/ticketing/feature-booking/summary-page';
import { TRAVEL_REFINEMENT_AGENT } from '../domains/ticketing/feature-travel-planner/travel-agents';
import { About } from '../shell/about/about';
import { Home } from '../shell/home';
import { Root } from './root';

export const router = createBrowserRouter([
  {
    Component: Root,
    HydrateFallback: () => null,
    children: [
      { path: 'home', Component: Home },
      { path: 'about', Component: About },
      {
        path: 'dashboard',
        lazy: {
          Component: async () =>
            (await import('../shell/dashboard/dashboard')).Dashboard,
        },
      },
      {
        path: 'ticketing/booking',
        Component: BookingLayout,
        loader: showTicketingChat,
        children: [
          { index: true, loader: () => redirect('flight-search') },
          { path: 'flight-search', Component: FlightSearch },
          {
            path: 'reactive-flight-search',
            Component: ReactiveFlightSearch,
          },
          {
            path: 'flight-edit/:id',
            loader: requireLogin,
            Component: FlightEdit,
          },
          {
            path: 'advanced-flight-edit/:id',
            loader: requireLogin,
            lazy: {
              Component: async () =>
                (
                  await import('../domains/ticketing/feature-booking/advanced-flight-edit/advanced-flight-edit')
                ).AdvancedFlightEdit,
            },
          },
          { path: 'passenger-search', Component: PassengerSearch },
          { path: 'passenger-edit/:id', Component: PassengerEdit },
          { path: 'summary', Component: SummaryPage },
        ],
      },
      {
        path: 'ticketing/reporting',
        lazy: {
          Component: async () =>
            (
              await import('../domains/ticketing/feature-reporting/reporting-page')
            ).ReportingPage,
        },
      },
      {
        path: 'ticketing/travel-planner',
        loader: showRefinementChat,
        lazy: {
          Component: async () =>
            (
              await import('../domains/ticketing/feature-travel-planner/travel-planner-page')
            ).TravelPlannerPage,
        },
      },
      {
        path: 'next-flights',
        lazy: {
          Component: async () =>
            (
              await import('../domains/ticketing/feature-next-flights/next-flights')
            ).NextFlights,
        },
      },
      {
        path: 'luggage',
        lazy: {
          Component: async () =>
            (
              await import('../domains/luggage/feature-luggage/luggage-overview')
            ).LuggageOverview,
        },
      },
      {
        path: 'checkin',
        lazy: {
          Component: async () =>
            (await import('../domains/checkin/feature-checkin/checkin-page'))
              .CheckinPage,
        },
      },
      { path: '*', loader: () => redirect('/home') },
    ],
  },
]);

function showTicketingChat() {
  useAssistantStore.getState().showChat({
    agentId: TICKETING_AGENT,
    planningAgentId: PLANNING_AGENT,
  });
  return null;
}

function showRefinementChat() {
  useAssistantStore.getState().showChat({
    agentId: TRAVEL_REFINEMENT_AGENT,
    greeting: 'Do you want to refine your travel plan?',
  });
  return null;
}
