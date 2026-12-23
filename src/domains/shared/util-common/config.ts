import { fetchJson } from './http';

export interface Config {
  baseUrl: string;
  agUiUrl: string;
  aiServerUrl: string;
}

export const config: Config = {
  baseUrl: 'https://demo.angulararchitects.io/api',
  agUiUrl: 'http://localhost:3001/ag-ui/ticketingAgent',
  aiServerUrl: 'http://localhost:3001',
};

export async function loadConfig(): Promise<void> {
  Object.assign(config, await fetchJson<Partial<Config>>('/config.json'));
}

export function agUiUrlFor(agentId: string): string {
  return new URL(agentId, config.agUiUrl).toString();
}
