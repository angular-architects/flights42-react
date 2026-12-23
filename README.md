# Flights42 – React client

A React port of the Angular client of Flights42. It talks to the same servers,
without any changes to them.

This is a teaching project: the code favours readability over edge cases.

## Prerequisites

- Node.js 22.22 or newer
- For the AI features: the AI server on <http://localhost:3001>, either the
  Mastra server of the Flights42 repository (`npm run ai-server`) or its Java
  or .NET port

Without an AI server, all pages still work except the assistant, the dashboard,
reporting, the travel planner, the document scan, and the list of booked
flights.

## Starting

```bash
npm install
npm start
```

The client runs on <http://localhost:5173>. The server addresses are in
`public/config.json`.

For the hotel search as an MCP app, start the MCP server too
(`npm run mcp-server`) and set `USE_MCP` to `true` in
`feature-flags/feature-flags.ts` of the Flights42 repository.

## Scripts

| Command             | Purpose                                     |
| ------------------- | ------------------------------------------- |
| `npm start`         | development server                          |
| `npm run build`     | type check and production build             |
| `npm run typecheck` | type check only                             |
| `npm run lint`      | ESLint                                      |
| `npm run format`    | Prettier                                    |
| `npm test`          | tests in a real browser (headless Chromium) |

Before the first test run: `npx playwright install chromium`

## Structure

```
src/
  main.tsx         loads config.json, then renders <App />
  app/             router, providers, assistant with its agent stores
  shell/           layout, navigation, home, about, dashboard
  domains/
    ticketing/     flights, passengers, reporting, travel planner, AI tools
    checkin/       check-in form with document scan
    luggage/       luggage overview
    shared/        UI components, forms, assistant chat, CopilotKit helpers
  a2ui-catalog/    Zod schemas shared with the AI server
  testing/         mocks and helpers for the tests
```

Inside a domain, `data` holds API access and stores, `ui` holds components that
only display data, and each `feature-*` folder holds one feature.

## From Angular to React

| Angular client                     | React client                                | Example                                          |
| ---------------------------------- | ------------------------------------------- | ------------------------------------------------ |
| `resource`, `httpResource`         | `useQuery` with `queryOptions`              | `ticketing/data/flight-client.ts`                |
| NgRx Signal Store                  | Zustand store, only for shared client state | `ticketing/data/flight-store.ts`                 |
| events and reducers                | `useReducer`                                | `luggage/feature-luggage/luggage-reducer.ts`     |
| `computed`                         | plain expression during render              | `ticketing/feature-reporting/reporting-page.tsx` |
| `linkedSignal` for form models     | `values` option of `useForm`                | `checkin/feature-checkin/checkin-page.tsx`       |
| Signal Forms with schemas          | React Hook Form with a Zod schema           | `ticketing/data/flight-schema.ts`                |
| services with dependency injection | modules and custom hooks                    | `checkin/feature-checkin/use-checkin-scan.ts`    |
| `canActivate` guard                | route `loader` with `redirect`              | `shared/util-auth/auth.ts`                       |
| `canDeactivate` guard              | `useBlocker`                                | `shared/ui-forms/unsaved-changes-guard.tsx`      |
| `loadComponent`                    | `lazy` route property                       | `app/router.ts`                                  |
| content projection                 | `children`                                  | `ticketing/ui/flight-card.tsx`                   |
| directives                         | small components                            | `shared/ui-common/tooltip.tsx`                   |
| pipes                              | functions                                   | `shared/util-common/date-utils.ts`               |
| `initAgentStore`                   | `useInitAgentStore`                         | `shared/util-copilotkit/use-init-agent-store.ts` |
| `injectTicketingAgentStore`, ...   | one `use...AgentStore` hook per agent       | `ticketing/ai/ticketing-agent-store.ts`          |
| `injectAgentStore`                 | `useAgentStore`                             | `shared/util-copilotkit/use-agent-store.ts`      |
| `HttpTestingController`            | Mock Service Worker                         | `testing/mock-flight-api.ts`                     |

The paths in the last column are relative to `src/domains`, except those that
start with `app` or `testing`, which are relative to `src`.

## Good to know

- The React Compiler memoizes components, so the code has no `useMemo`,
  `useCallback` or `memo`. An agent of CopilotKit is a mutable object, which the
  compiler cannot see. Read agents only through an agent store hook.
- Each agent has one `*-agent-store.ts` file with its whole configuration:
  memory, initial state, tools, components and action cards. Its hook creates
  the agent on the first call and reuses it later, so a conversation survives a
  page change.
- Each tool has a create function. A tool handler runs outside of rendering and
  cannot call hooks, so the agent store passes in what the tool needs, for
  example `createFindFlightsTool(navigate)`.
- Call the hook of an agent in one mounted component only, because it registers
  the tools. The chat outlives the pages, so `app/assistant.tsx` calls the hooks
  of its agents. It wraps the layout, so these agents exist before a page
  renders. Other components read the same agent with `useAgentStore(agentId)`.
- `CopilotKitProvider` rejects an empty agent list in production, but the hooks
  add their agents later. `app/app.tsx` therefore passes an unused placeholder.
- CopilotKit is a pinned release candidate. Upgrade it together with `@ag-ui/*`,
  `@standard_ui/*` and `rxjs`.
- CopilotKit logs a license notice for `selfManagedAgents`. It concerns
  production use.

The [plan](plan/001-port-angular-client-to-react.md) describes the decisions
behind the port.
