import type { Node, Edge } from '@xyflow/react';

// ── App Types ──────────────────────────────────────────────
export interface App {
  id: string;
  name: string;
  icon: string;
  color: string;
}

// ── Node Status ────────────────────────────────────────────
export type NodeStatus = 'healthy' | 'degraded' | 'down';

// ── Node Types ─────────────────────────────────────────────
export type ServiceNodeType = 'service' | 'database';

// ── Service Node Data ──────────────────────────────────────
export interface ServiceNodeData {
  name: string;
  type: ServiceNodeType;
  status: NodeStatus;
  cost: string;
  cpu: number;
  memory: string;
  disk: string;
  region: number;
  provider: string;
  description: string;
  sliderValue: number;
  [key: string]: unknown;
}

// ── Graph Types ────────────────────────────────────────────
export type ServiceNode = Node<ServiceNodeData, 'service'>;
export type AppEdge = Edge;

export interface GraphData {
  nodes: ServiceNode[];
  edges: AppEdge[];
}

// ── API Response Types ─────────────────────────────────────
export interface AppsResponse {
  apps: App[];
}

export interface GraphResponse {
  nodes: ServiceNode[];
  edges: AppEdge[];
}
