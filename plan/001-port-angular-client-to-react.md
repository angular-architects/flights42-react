# 001 — Port the Flights42 client from Angular to React

Created 2026-12-23, implemented the same day. Sources:

- `../../flights42/src` (Angular 22, branch `AGU-solution`): the reference for
  behaviour and look.
- `../../flights42/a2ui-catalog`: Zod schemas shared by client and AI server.
- The published packages of CopilotKit React `2.0.0-rc.83`. The points marked
  "verified" below were tried out in a small throwaway project.

## Goal

Re-implement the Flights42 client as a React application. It talks to the
existing servers **without changes to them**: the flight demo API, the AI server
(Mastra, port 3001, or its Java and .NET ports) and the MCP server (port 3002).

This is a teaching project: readability beats edge cases. Prefer the way a
React developer would write a feature today over a line-by-line translation of
the Angular code. Keep every file small enough to explain on a slide.

## Stack

- React 19.3, TypeScript 6.0 (strict), Vite 8, npm.
  TypeScript 7 is not possible yet: `typescript-eslint` 8.77 requires `<6.1`
- React Compiler 1.0 through `@rolldown/plugin-babel`. We write no `useMemo`,
  `useCallback` or `memo` by hand
- React Router 8.5 as a data router (`createBrowserRouter`), as a pure SPA
- TanStack Query 5 for server state
- Zustand 5 for the little client state that several pages or AI tools share
- React Hook Form 7 with Zod 4 (`@hookform/resolvers`) for forms
- CopilotKit: `@copilotkit/react-core` **2.0.0-rc.83**, pinned. The npm tag
  `latest` still points to the old 1.x line. All imports come from the package
  root and `/generative-ui`; the `/v2` paths are deprecated
- `@ag-ui/client` 1.0.5 and `@standard_ui/a2ui`, `@standard_ui/ag-ui` 0.6.0,
  pinned to the versions that CopilotKit uses. Newer ones would be installed twice
- CSS Modules plus one global stylesheet with the existing custom properties
- `sonner` (toasts), `react-markdown`, `chart.js` with `react-chartjs-2`,
  `date-fns`. No component library: dialogs use the native `<dialog>`
- Vitest 5 in browser mode, `vitest-browser-react`, `msw`
- ESLint 10 with `react-hooks` and `simple-import-sort`, Prettier with the
  settings of the original
- Code rules from the original's `AGENTS.md`: always braces, no code comments,
  named types next to Zod schemas

## From Angular to React

This table is also the common thread for teaching.

| Angular client                         | React port                                               |
| -------------------------------------- | -------------------------------------------------------- |
| `resource`, `httpResource`             | `useQuery` with `queryOptions(...)`                      |
| mutations in detail stores             | `useMutation`, then `invalidateQueries`                  |
| NgRx Signal Store                      | small Zustand store, only for shared client state        |
| `computed`                             | plain expression during render                           |
| `linkedSignal` for form models         | `values` option of `useForm`                             |
| Signal Forms with schemas              | React Hook Form with a Zod schema                        |
| services and DI                        | modules and hooks; context only where a subtree differs  |
| functional guards                      | route `loader` with `redirect`; `useBlocker` for exit    |
| `loadComponent`                        | `lazy` route property                                    |
| router events for the loading backdrop | `useNavigation()`                                        |
| content projection, templates          | `children` and render props                              |
| directives (tooltip, click warning)    | small components                                         |
| pipes                                  | functions                                                |
| `effect` for synchronisation           | event handler where possible, `useEffect` as last resort |

## Scope

| Route                       | Port                                                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `/home`, `/about`           | yes; about shows tabs, dialog, tooltips and data table                                                              |
| `/dashboard`                | yes, lazy (A2UI dashboard)                                                                                          |
| `/ticketing/booking/…`      | flight search, reactive flight search, flight edit, advanced flight edit, passenger search, passenger edit, summary |
| `/ticketing/reporting`      | yes                                                                                                                 |
| `/ticketing/travel-planner` | yes                                                                                                                 |
| `/next-flights`, `/luggage` | yes                                                                                                                 |
| `/checkin?ticketId=…`       | yes; a query parameter replaces the matrix parameter                                                                |
| anything else               | redirect to `/home`                                                                                                 |

The assistant chat stays mounted in the shell on every page.

Not ported, because these parts only show Angular variants or are unused:

- the `simple-*` stores, `NormalizedStore`, `proto-flight-edit`
- two of the three tabbed panes, the simple data table, date-input directives,
  `custom-template-outlet`, alternative city pipe, blink helper
- the Module Federation wrapper, auth interceptor, global error handler
- the feature flags: we port only the active paths (action cards and approval
  on, DSL display off)

## Architecture

```
src/
  main.tsx                 loads config.json, then renders <App />
  app/                     router, providers, query client, agents
  shell/                   layout, navbar, sidebar, home, about, dashboard
  domains/
    ticketing/             data, ui, ai, feature-booking, feature-next-flights,
                           feature-reporting, feature-travel-planner
    checkin/               data, feature-checkin
    luggage/               data, feature-luggage
    shared/                ui-common, ui-forms, ui-assistant,
                           util-common, util-copilotkit
  a2ui-catalog/            copied Zod schemas
  styles/                  global.css with custom properties
public/                    config.json, images
```

The folders match the original, so both versions can be shown side by side.
Domains may import from `shared`, never from each other's features. `app` and
`shell` may import from all domains.

### Server state

Each `data` folder has plain `fetch` functions and query options next to them:

```ts
export function flightsQuery(filter: FlightFilter) {
  return queryOptions({
    queryKey: ['flights', filter],
    queryFn: () => findFlights(filter),
    enabled: filter.from !== '' && filter.to !== '',
    placeholderData: keepPreviousData,
  });
}
```

Components, route loaders and AI tools use the same options object. Tools call
`queryClient.fetchQuery(flightsQuery(filter))`, so a search by the assistant
and a search by the user share one cache.

### Client state

| Store               | Content                                                |
| ------------------- | ------------------------------------------------------ |
| `useFlightStore`    | filter (`Graz` → `Hamburg`), basket, delay in minutes  |
| `usePassengerStore` | filter, selected passengers                            |
| `usePlanStore`      | travel plan steps with add, move, swap, reverse, …     |
| `useAssistantStore` | agent mode (plan or execution), agent of the open chat |
| `useDashboardPrefs` | dashboard settings                                     |

Everything else is local `useState` or derived during render. The summary page,
for example, needs no store: it reads the two basket stores. Luggage uses
`useReducer`, which matches the events and reducer of the original.

AI tools run outside of render and read stores with `useFlightStore.getState()`.

### Forms

One library for all forms. The advanced flight edit form consists of
`FlightForm`, `PricesForm` and `AircraftForm` inside one `FormProvider`.

- Prices use `useFieldArray`; duplicate flight classes and round trips are Zod
  `superRefine` rules
- The async city check is an async Zod `refine`. It goes through
  `queryClient.fetchQuery`, so each city is requested only once
- `DelayStepper` and `DateControl` are controlled components (`value`,
  `onChange`), connected with `useController`
- Leaving a dirty form: one `useUnsavedChangesWarning(isDirty)` hook built on
  `useBlocker` and the confirm dialog

**Rule for the React Compiler (verified):** sub-forms read state with
`useFormState({ control })`, `useController` and `useWatch`. `formState` from
`useFormContext()` and `watch()` are not updated in compiled components.

### AI integration

The app talks to the AG-UI endpoints directly, without a CopilotKit runtime.
Each agent has one `*-agent-store.ts` file. Its hook, for example
`useTicketingAgentStore()`, passes the whole configuration to
`useInitAgentStore` and returns the store, like `initAgentStore` in Angular. The
`HttpAgent` is created on the first call and then reused.

| Agent                   | Tools and UI in the client                                          |
| ----------------------- | ------------------------------------------------------------------- |
| `ticketingAgent`        | flight tools, `checkIn`, action cards with undo, widgets, approvals |
| `planningAgent`         | flight tools (read), plan tools, plan widget                        |
| `travelPlannerAgent`    | flight and hotel widgets, workflow progress                         |
| `travelRefinementAgent` | shared state (`TravelPlan`)                                         |
| `reportingAgent`        | `renderChart`, tool details                                         |
| `checkinAgent`          | `fillCheckinForm`, image upload                                     |
| `dashboardAgent`        | `submitFlightSearch`, A2UI surface                                  |

`<Assistant>` wraps the root layout and calls the hooks of the chat agents
(ticketing, planning, travel refinement). Their tools must outlive a page change,
because the chat does. The other agents are initialized by their page. Each hook
is called in one mounted component only; further readers use
`useAgentStore(agentId)`. Tool files contain a name, a description, a Zod schema
and a handler; schemas and descriptions are copied from the original.
Each one exports a create function, for example `createFindFlightsTool(navigate)`.
Hooks do not work inside a handler, so the store passes in what the tool needs.

**Reading an agent (verified).** An agent is a mutable object with a constant
reference. A compiled component therefore keeps showing old messages. One hook
solves this, and no component calls `useAgent` directly:

```ts
export function useAgentStore(agentId: string): AgentStore {
  'use no memo';
  const { agent } = useAgent({ agentId });
  return {
    agentId,
    threadId: agent.threadId,
    agent,
    messages: [...agent.messages],
    state: agent.state,
    isRunning: agent.isRunning,
  };
}
```

**Middlewares**, ported from `agent-middlewares.ts`:

| Original                  | Port                                                       |
| ------------------------- | ---------------------------------------------------------- |
| `developerMessagesAsUser` | same                                                       |
| `attachSentFilter`        | same; only for agents with server memory                   |
| `hideA2uiActivities`      | same                                                       |
| `StandardUIMiddleware`    | same, only for the agents that send A2UI                   |
| `omitCatalog`             | replaced by `generativeUI={{ ui, includeCatalog: false }}` |

With `includeCatalog: false` the extra data per request drops from about 102 kB
to 6 kB (verified).

**Chat.** The chat UI stays our own, as in Angular: message list, input, mode
selector, reset. CopilotKit's hooks render tool calls, activities (A2UI,
MCP apps) and interrupts (`useInterrupt` with `renderInChat: false`).

**A2UI (verified).** `CopilotChatConfigurationProvider` needs the `threadId` of
the agent. Without it, the provider makes up its own id, and no surface is found.
The custom catalog keeps its id, the `TicketWidget` and
the `checkIn` function. It needs its own `Button`, because CopilotKit's button
has no `action` event. If a surface contains an unknown prop, nothing of it is
drawn. The chat then shows only "Part of this UI couldn't be shown"; the reason is in
`content.issues` of the activity message.

**One helper for tool details.** Dashboard, reporting and travel progress each
have their own code for collecting tool calls. The port has one
`collectToolCalls` function and one `<ToolCallDetails />` component.

### Styling

`styles.css` (about 1,200 lines) selects many Angular elements, such as
`app-flight-card` or `app-checkin-page`. React renders no such elements.

- Custom properties, base elements, buttons, form fields and cards go to
  `global.css`
- Rules for one component go to its CSS Module
- `:host` becomes the class of the root element; `::ng-deep` disappears
- Rules for `[copilotgenerativeui…]` attributes are rewritten for the
  React DOM, for example `.a2ui-surface`

## Deliberate differences

- **Flight details come from the API.** The Angular client overwrites `delay`,
  `aircraft` and `prices` with initial values after loading. The API delivers
  real values today, so the port shows them.
- **Passenger status is a wider list.** The API returns values such as `Gold`
  and `Bronze`, but the original offers only A, B and C. The port offers the API
  values too.
- `ticketId` is a query parameter.
- The city check caches its results.

These were decided during the implementation:

- The page titles, the reactive search and the error messages are worded
  freely; the original prints some errors as raw JSON.
- Validation errors appear after the first change, not on page load.
- The check-in button opens the confirmation only if the form is valid.
- The passenger search runs only after a click on "Search".
- The round trip error is shown at the field `from`.
- The reactive flight search does not show the hint "There may be a delay!",
  because it only demonstrated a custom template outlet.

## Risks to check first

1. **CopilotKit 2.0 is a release candidate.** Pin the exact version. All
   CopilotKit imports stay in `util-copilotkit`, `ui-assistant` and the `ai`
   folders.
2. **Real servers.** The checks so far used a fake agent. Server memory,
   Mastra interrupts and streaming A2UI must be tried against port 3001 early.
3. **MCP apps** were not tried in React yet.
4. **`forwardedProps` are sent with the first run only**, not with the automatic
   follow-up run after a client tool (verified). This is fine for
   `preventCaching`, because the dashboard tool has `followUp: false`.
5. **License notice.** `selfManagedAgents` without a license key logs a message
   to the console, as in Angular. It says that production use needs a key.
6. **Strict Mode** runs effects twice in development. Actions that start an
   agent run belong in event handlers, not in effects.

### Outcome

1. Everything runs with the pinned release candidate. `rxjs` must be pinned to
   7.8.1 as well: `@ag-ui/client` requires exactly this version, and a second
   copy breaks the types of the middlewares.
2. All seven agents were tried against the real Mastra server.
3. MCP apps work. They need `USE_MCP = true` in the feature flags of the
   server. This was tried with a copy of the server, because the flag is off.
4. The app builds its own chat. It must therefore render `<CopilotKitStyles />`,
   otherwise the default tool card has no styles.
5. The .NET server gives a tool result the same message id as the message with
   the tool call. The chat filters tool messages out before it renders the list,
   so keys stay unique.

## Already verified

Tried with React 19, the React Compiler, a fake AG-UI agent and jsdom:

- [x] Snapshot hook shows new messages; plain `useAgent` does not
- [x] Client tools navigate with `useNavigate` and trigger the follow-up run
- [x] Interrupts show the options of Mastra's suspend payload and resume
- [x] A2UI: custom widget, local `checkIn` function without a new agent run,
      and a new surface after a chat reset
- [x] Async Zod validation with pending state, and field arrays

## Steps

Each phase ends with a running app.

### Phase 1: Foundation

- [x] Vite project with TypeScript, React Compiler, ESLint, Prettier, Vitest
- [x] Copy `public/`, port `global.css`
- [x] Load `config.json`, set up the query client, router and toasts
- [x] Shell: layout, navbar, sidebar, home, loading backdrop

### Phase 2: Booking

- [x] Flight, passenger and ticket data access with query options
- [x] Flight search with card, basket and delay; reactive search (300 ms)
- [x] Passenger search and summary
- [x] Flight edit and passenger edit: login redirect, unsaved changes, toasts
- [x] Tests: flight search, reactive search, flight edit, flight store

### Phase 3: Advanced forms and remaining pages

- [x] `DelayStepper`, `DateControl`, field errors, field metadata pane
- [x] Advanced flight edit with sub-forms and async validation
- [x] About page: tabs, dialog, tooltips, click with warning, data table
- [x] Next flights, luggage, check-in form

### Phase 4: AI foundation

- [x] `useInitAgentStore`, middlewares, `useAgentStore`, `CopilotKitProvider`
- [x] Chat with `ticketingAgent` against the real AI server (risk 2)
- [x] Flight tools and `checkIn`, registered in the root layout
- [x] Message, flight, hotel and destination widgets
- [x] Approvals; action cards for booking and cancelling with undo
- [x] Chat reset: abort, clear messages, new thread, clear sent history
- [x] Tests: `toggleFlightSelection`, and the chat with a mocked `HttpAgent`

### Phase 5: More agents

- [x] Planning: plan store, plan tools, plan widget, hand-over to execution
- [x] Reporting: `renderChart`, chart, generated code, `<ToolCallDetails />`
- [x] Check-in: image upload scaled to 1280 px, `fillCheckinForm`
- [x] Travel planner: form, workflow progress, refinement with shared state
- [x] A2UI catalog and dashboard, including `preventCaching` and `/info`
- [x] MCP apps (risk 3)

### Phase 6: Finish

- [x] Compare every page with the Angular client side by side
- [x] Try all agents against the Mastra server, then the Java and .NET ports
- [x] README: start, structure, table "From Angular to React"

## Done when

- Every route of the scope table behaves like the original, apart from the
  deliberate differences
- All agents work against the unchanged Mastra server
- Lint, type check and tests pass
