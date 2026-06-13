import { useCallback, useEffect, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  useReactFlow,
  addEdge,
  MiniMap,
  type OnConnect,
  type NodeTypes,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { TopBar } from './TopBar';
import { LeftRail } from './LeftRail';
import { RightPanel } from './RightPanel';
import { ServiceNode } from '../canvas/ServiceNode';
import { useGraph } from '../../hooks/use-graph';
import { useAppStore } from '../../store/app-store';
import { Button } from '../ui/button';
import { AlertTriangle, RefreshCw, Plus } from 'lucide-react';
import type { ServiceNodeData } from '../../types';

type FlowNode = Node<ServiceNodeData, 'service'>;

const nodeTypes: NodeTypes = {
  service: ServiceNode,
};

// ── Inner component — lives inside ReactFlowProvider so useReactFlow() works ──
function AppLayoutInner() {
  const selectedAppId = useAppStore((s) => s.selectedAppId);
  const setSelectedNodeId = useAppStore((s) => s.setSelectedNodeId);
  const theme = useAppStore((s) => s.theme);

  const { data, isLoading, isError, refetch } = useGraph(selectedAppId);
  const { fitView } = useReactFlow();
  const hasFitRef = useRef(false);

  const [nodes, setNodes, onNodesChange] = useNodesState<FlowNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);


  // Sync graph data from API
  useEffect(() => {
    if (!selectedAppId) return;
    if (data) {
      setNodes(data.nodes as FlowNode[]);
      setEdges(data.edges as Edge[]);
      hasFitRef.current = false;
    }
  }, [data, selectedAppId, setNodes, setEdges]);

  // Fit view after nodes render
  useEffect(() => {
    if (nodes.length > 0 && !hasFitRef.current) {
      const timer = setTimeout(() => {
        fitView({ padding: 0.3, duration: 400 });
        hasFitRef.current = true;
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [nodes, fitView]);

  // Handle fit view button
  const handleFitView = useCallback(() => {
    fitView({ padding: 0.3, duration: 400 });
  }, [fitView]);

  // Handle node click
  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: FlowNode) => {
      setSelectedNodeId(node.id);
    },
    [setSelectedNodeId]
  );

  // Handle pane click
  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  // Delete node and its associated edges
  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((n) => n.id !== nodeId));
      setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
      setSelectedNodeId(null);
    },
    [setNodes, setEdges, setSelectedNodeId]
  );

  // Keyboard shortcut: Ctrl+F for fit view, Delete/Backspace for node deletion
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        handleFitView();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        const selectedNodes = nodes.filter((n) => n.selected);
        if (selectedNodes.length > 0) {
          const selectedIds = new Set(selectedNodes.map((n) => n.id));
          setNodes((nds) => nds.filter((n) => !selectedIds.has(n.id)));
          setEdges((eds) =>
            eds.filter((e) => !selectedIds.has(e.source) && !selectedIds.has(e.target))
          );
          setSelectedNodeId(null);
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [nodes, setNodes, setEdges, setSelectedNodeId, handleFitView]);

  // Add node dynamically and connect to the workflow
  const handleAddNode = useCallback(
    (type: 'service' | 'database') => {
      const newId = `node-${Date.now()}`;

      setNodes((currentNodes) => {
        const selectedNodeId = useAppStore.getState().selectedNodeId;
        const sourceNode =
          currentNodes.find((n) => n.id === selectedNodeId) ?? currentNodes[0];

        const offsetX = (Math.random() - 0.5) * 120;
        const position = sourceNode
          ? { x: sourceNode.position.x + offsetX, y: sourceNode.position.y + 250 }
          : { x: 100 + Math.random() * 150, y: 100 + Math.random() * 150 };

        const newNode: FlowNode = {
          id: newId,
          type: 'service',
          position,
          data: {
            name: type === 'database' ? 'New Database' : 'New Service',
            type: type,
            status: 'healthy',
            cost: '$0.02/HR',
            cpu: 0.01,
            memory: '0.04 GB',
            disk: '5.00 GB',
            region: 1,
            provider: 'aws',
            description: 'A newly created service node',
            sliderValue: 20,
          },
        };

        if (sourceNode) {
          const newEdge: Edge = {
            id: `e-${sourceNode.id}-${newId}`,
            source: sourceNode.id,
            target: newId,
            animated: true,
            style: { stroke: '#525252', strokeWidth: 2 },
          };
          setEdges((eds) => addEdge(newEdge, eds));
        }

        return [...currentNodes, newNode];
      });
    },
    [setNodes, setEdges]
  );

  // Update node data from inspector
  const updateNodeData = useCallback(
    (nodeId: string, updates: Partial<ServiceNodeData>) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === nodeId) {
            return { ...node, data: { ...node.data, ...updates } };
          }
          return node;
        })
      );
    },
    [setNodes]
  );

  // Handle connection
  const onConnect: OnConnect = useCallback(
    (connection) => {
      setEdges((eds) =>
        addEdge(
          { ...connection, animated: true, style: { stroke: '#525252', strokeWidth: 2 } },
          eds
        )
      );
    },
    [setEdges]
  );

  // Canvas content
  const renderCanvas = () => {
    if (!selectedAppId) {
      return (
        <div className="canvas-empty">
          <div className="canvas-empty-content">
            <div className="canvas-empty-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                <rect width="64" height="64" rx="16" fill="#27272a" />
                <path
                  d="M20 20h10v10H20V20zm14 0h10v10H34V20zm-14 14h10v10H20V34zm14 8l5-8 5 8H34z"
                  fill="#52525b"
                />
              </svg>
            </div>
            <h3>Select an application</h3>
            <p>Choose an app from the panel to view its service graph</p>
          </div>
        </div>
      );
    }

    if (isLoading) {
      return (
        <div className="canvas-loading">
          <div className="canvas-loading-content">
            <div className="loading-spinner" />
            <p>Loading graph...</p>
          </div>
        </div>
      );
    }

    if (isError) {
      return (
        <div className="canvas-error">
          <div className="canvas-error-content">
            <AlertTriangle className="h-12 w-12 text-red-400" />
            <h3>Failed to load graph</h3>
            <p>Could not fetch graph data for this application.</p>
            <Button variant="outline" onClick={() => refetch()}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </div>
        </div>
      );
    }

    return (
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={{
          style: { stroke: '#525252', strokeWidth: 2 },
          animated: true,
        }}
        fitView
        className="graph-canvas"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1.5}
          color={theme === 'dark' ? '#404040' : '#cbd5e1'}
        />
        <Controls className="graph-controls" showInteractive={false} />
        <MiniMap
          className="graph-minimap"
          nodeColor={(node) => {
            if (node.data?.type === 'database') return '#8b5cf6';
            return '#3b82f6';
          }}
          maskColor="rgba(0, 0, 0, 0.4)"
          style={{
            backgroundColor: theme === 'dark' ? '#18181b' : '#ffffff',
            border: '1px solid var(--border-primary)',
            borderRadius: '8px',
          }}
        />
      </ReactFlow>
    );
  };

  return (
    <div className="app-layout">
      <TopBar onFitView={handleFitView} />
      <div className="app-layout-body">
        <LeftRail />
        <main className="canvas-area">
          {renderCanvas()}
          {selectedAppId && !isLoading && !isError && (
            <div className="canvas-actions nodrag" style={{ display: 'flex', gap: '8px' }}>
              <Button
                onClick={() => handleAddNode('service')}
                size="sm"
                variant="secondary"
                className="shadow-md"
              >
                <Plus className="h-3.5 w-3.5 mr-1.5" /> Service
              </Button>
              <Button
                onClick={() => handleAddNode('database')}
                size="sm"
                variant="secondary"
                className="shadow-md"
              >
                <Plus className="h-3.5 w-3.5 mr-1.5" /> Database
              </Button>
            </div>
          )}
        </main>
        <RightPanel nodes={nodes} onUpdateNode={updateNodeData} onDeleteNode={deleteNode} />
      </div>
    </div>
  );
}

// ── Public export — App.tsx already provides ReactFlowProvider, so no extra wrapper needed ──
export function AppLayout() {
  return <AppLayoutInner />;
}
