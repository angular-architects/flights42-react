import { queryOptions } from '@tanstack/react-query';

import { config } from './config';
import { fetchJson } from './http';

export interface BackendInfo {
  name: string;
  dashboardCaching: boolean;
}

export const backendInfoQuery = queryOptions({
  queryKey: ['backend-info'],
  queryFn: () => fetchJson<BackendInfo>(`${config.aiServerUrl}/info`),
  staleTime: Infinity,
});
