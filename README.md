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

