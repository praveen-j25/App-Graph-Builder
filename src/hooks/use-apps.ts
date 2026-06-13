import { useQuery } from '@tanstack/react-query';
import type { App } from '../types';

interface AppsResponse {
  apps: App[];
}

async function fetchApps(): Promise<App[]> {
  const response = await fetch('/api/apps');
  if (!response.ok) {
    throw new Error('Failed to fetch apps');
  }
  const data: AppsResponse = await response.json();
  return data.apps;
}

export function useApps() {
  return useQuery({
    queryKey: ['apps'],
    queryFn: fetchApps,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}
