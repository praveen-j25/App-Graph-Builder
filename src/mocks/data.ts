import type { App, ServiceNode, AppEdge } from '../types';

// ── Apps ───────────────────────────────────────────────────
export const mockApps: App[] = [
  { id: 'supertokens-golang', name: 'supertokens-golang', icon: '🟦', color: '#00ADD8' },
  { id: 'supertokens-java', name: 'supertokens-java', icon: '☕', color: '#ED8B00' },
  { id: 'supertokens-python', name: 'supertokens-python', icon: '🐍', color: '#3776AB' },
  { id: 'supertokens-ruby', name: 'supertokens-ruby', icon: '💎', color: '#CC342D' },
  { id: 'supertokens-go', name: 'supertokens-go', icon: '🟩', color: '#00ADD8' },
];

// ── Graph Data per App ─────────────────────────────────────
interface GraphEntry {
  nodes: ServiceNode[];
  edges: AppEdge[];
}

const graphsMap: Record<string, GraphEntry> = {
  'supertokens-golang': {
    nodes: [
      {
        id: 'node-1',
        type: 'service',
        position: { x: 250, y: 50 },
        data: {
          name: 'API Gateway',
          type: 'service',
          status: 'healthy',
          cost: '$0.03/HR',
          cpu: 0.02,
          memory: '0.05 GB',
          disk: '10.00 GB',
          region: 1,
          provider: 'aws',
          description: 'Main API Gateway service handling incoming requests',
          sliderValue: 45,
        },
      },
      {
        id: 'node-2',
        type: 'service',
        position: { x: 50, y: 300 },
        data: {
          name: 'Redis',
          type: 'database',
          status: 'down',
          cost: '$0.03/HR',
          cpu: 0.02,
          memory: '0.05 GB',
          disk: '10.00 GB',
          region: 1,
          provider: 'aws',
          description: 'In-memory cache for session storage',
          sliderValue: 20,
        },
      },
      {
        id: 'node-3',
        type: 'service',
        position: { x: 500, y: 200 },
        data: {
          name: 'Postgres',
          type: 'database',
          status: 'healthy',
          cost: '$0.03/HR',
          cpu: 0.02,
          memory: '0.05 GB',
          disk: '10.00 GB',
          region: 1,
          provider: 'aws',
          description: 'Primary relational database',
          sliderValue: 65,
        },
      },
      {
        id: 'node-4',
        type: 'service',
        position: { x: 400, y: 420 },
        data: {
          name: 'MongoDB',
          type: 'database',
          status: 'down',
          cost: '$0.03/HR',
          cpu: 0.02,
          memory: '0.05 GB',
          disk: '10.00 GB',
          region: 1,
          provider: 'aws',
          description: 'Document store for unstructured data',
          sliderValue: 30,
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true },
      { id: 'e1-3', source: 'node-1', target: 'node-3', animated: true },
      { id: 'e1-4', source: 'node-1', target: 'node-4', animated: true },
    ],
  },
  'supertokens-java': {
    nodes: [
      {
        id: 'node-1',
        type: 'service',
        position: { x: 200, y: 80 },
        data: {
          name: 'Auth Service',
          type: 'service',
          status: 'healthy',
          cost: '$0.05/HR',
          cpu: 0.04,
          memory: '0.12 GB',
          disk: '5.00 GB',
          region: 2,
          provider: 'gcp',
          description: 'Java authentication service',
          sliderValue: 55,
        },
      },
      {
        id: 'node-2',
        type: 'service',
        position: { x: 100, y: 320 },
        data: {
          name: 'MySQL',
          type: 'database',
          status: 'healthy',
          cost: '$0.04/HR',
          cpu: 0.03,
          memory: '0.08 GB',
          disk: '20.00 GB',
          region: 2,
          provider: 'gcp',
          description: 'Primary MySQL database',
          sliderValue: 40,
        },
      },
      {
        id: 'node-3',
        type: 'service',
        position: { x: 450, y: 250 },
        data: {
          name: 'Kafka',
          type: 'service',
          status: 'degraded',
          cost: '$0.06/HR',
          cpu: 0.05,
          memory: '0.20 GB',
          disk: '15.00 GB',
          region: 2,
          provider: 'gcp',
          description: 'Message broker for event streaming',
          sliderValue: 75,
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true },
      { id: 'e1-3', source: 'node-1', target: 'node-3', animated: true },
    ],
  },
  'supertokens-python': {
    nodes: [
      {
        id: 'node-1',
        type: 'service',
        position: { x: 250, y: 60 },
        data: {
          name: 'Flask API',
          type: 'service',
          status: 'healthy',
          cost: '$0.02/HR',
          cpu: 0.01,
          memory: '0.03 GB',
          disk: '8.00 GB',
          region: 1,
          provider: 'azure',
          description: 'Python Flask API server',
          sliderValue: 30,
        },
      },
      {
        id: 'node-2',
        type: 'service',
        position: { x: 100, y: 300 },
        data: {
          name: 'Redis',
          type: 'database',
          status: 'healthy',
          cost: '$0.01/HR',
          cpu: 0.01,
          memory: '0.02 GB',
          disk: '5.00 GB',
          region: 1,
          provider: 'azure',
          description: 'Caching layer',
          sliderValue: 15,
        },
      },
      {
        id: 'node-3',
        type: 'service',
        position: { x: 450, y: 300 },
        data: {
          name: 'Postgres',
          type: 'database',
          status: 'degraded',
          cost: '$0.03/HR',
          cpu: 0.02,
          memory: '0.06 GB',
          disk: '12.00 GB',
          region: 1,
          provider: 'azure',
          description: 'PostgreSQL database',
          sliderValue: 50,
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true },
      { id: 'e1-3', source: 'node-1', target: 'node-3', animated: true },
    ],
  },
};

// For apps without specific graph data, generate a default
const defaultGraph: GraphEntry = {
  nodes: [
    {
      id: 'node-1',
      type: 'service',
      position: { x: 250, y: 100 },
      data: {
        name: 'Web Server',
        type: 'service',
        status: 'healthy',
        cost: '$0.02/HR',
        cpu: 0.01,
        memory: '0.04 GB',
        disk: '5.00 GB',
        region: 1,
        provider: 'aws',
        description: 'Default web server',
        sliderValue: 25,
      },
    },
    {
      id: 'node-2',
      type: 'service',
      position: { x: 150, y: 350 },
      data: {
        name: 'Database',
        type: 'database',
        status: 'healthy',
        cost: '$0.03/HR',
        cpu: 0.02,
        memory: '0.05 GB',
        disk: '10.00 GB',
        region: 1,
        provider: 'aws',
        description: 'Primary database',
        sliderValue: 35,
      },
    },
    {
      id: 'node-3',
      type: 'service',
      position: { x: 400, y: 350 },
      data: {
        name: 'Cache',
        type: 'database',
        status: 'healthy',
        cost: '$0.01/HR',
        cpu: 0.01,
        memory: '0.02 GB',
        disk: '2.00 GB',
        region: 1,
        provider: 'aws',
        description: 'Caching service',
        sliderValue: 10,
      },
    },
  ],
  edges: [
    { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true },
    { id: 'e1-3', source: 'node-1', target: 'node-3', animated: true },
  ],
};

export function getGraphForApp(appId: string): GraphEntry {
  return graphsMap[appId] ?? defaultGraph;
}

/** Register an empty graph for a newly created app */
export function registerEmptyGraph(appId: string): void {
  graphsMap[appId] = { nodes: [], edges: [] };
}
