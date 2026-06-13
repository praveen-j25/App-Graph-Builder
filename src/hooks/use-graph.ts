import { useQuery } from '@tanstack/react-query';
import type { ServiceNode, AppEdge } from '../types';

interface GraphResponse {
  nodes: ServiceNode[];
  edges: AppEdge[];
}

async function fetchGraph(appId: string): Promise<GraphResponse> {
  const response = await fetch(`/api/apps/${appId}/graph`);
  if (!response.ok) {
    throw new Error('Failed to fetch graph data');
  }
  const data: GraphResponse = await response.json();
  return data;
}

export function useGraph(appId: string | null) {
  return useQuery({
    queryKey: ['graph', appId],
    queryFn: () => fetchGraph(appId!),
    enabled: !!appId,
    staleTime: 2 * 60 * 1000, // 2 minutes
    retry: 1,
  });
}
