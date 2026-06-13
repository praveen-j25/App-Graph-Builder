import { useCallback } from 'react';
import type { Node } from '@xyflow/react';
import { AppSelector } from '../app-selector/AppSelector';
import { NodeInspector } from '../inspector/NodeInspector';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '../ui/sheet';
import { useAppStore } from '../../store/app-store';
import type { ServiceNodeData } from '../../types';

type FlowNode = Node<ServiceNodeData, 'service'>;

interface RightPanelProps {
  nodes: FlowNode[];
  onUpdateNode: (nodeId: string, updates: Partial<ServiceNodeData>) => void;
  onDeleteNode: (nodeId: string) => void;
}

function PanelContent({ nodes, onUpdateNode, onDeleteNode }: RightPanelProps) {
  const selectedNodeId = useAppStore((s) => s.selectedNodeId);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);
  const nodeData = selectedNode?.data as ServiceNodeData | undefined;

  const handleUpdate = useCallback(
    (updates: Partial<ServiceNodeData>) => {
      if (selectedNodeId) {
        onUpdateNode(selectedNodeId, updates);
      }
    },
    [selectedNodeId, onUpdateNode]
  );

  return (
    <>
      <AppSelector />
      {nodeData && selectedNodeId && (
        <>
          <div className="panel-divider" />
          <NodeInspector
            nodeData={nodeData}
            onUpdate={handleUpdate}
            onDelete={() => onDeleteNode(selectedNodeId)}
          />
        </>
      )}
    </>
  );
}

export function RightPanel({ nodes, onUpdateNode, onDeleteNode }: RightPanelProps) {
  const isMobilePanelOpen = useAppStore((s) => s.isMobilePanelOpen);
  const setMobilePanelOpen = useAppStore((s) => s.setMobilePanelOpen);

  return (
    <>
      {/* Desktop panel */}
      <aside className="right-panel-desktop">
        <PanelContent nodes={nodes} onUpdateNode={onUpdateNode} onDeleteNode={onDeleteNode} />
      </aside>

      {/* Mobile drawer */}
      <Sheet open={isMobilePanelOpen} onOpenChange={setMobilePanelOpen}>
        <SheetContent className="right-panel-mobile">
          <SheetTitle className="sr-only">Application Panel</SheetTitle>
          <SheetDescription className="sr-only">
            Application selector and node inspector
          </SheetDescription>
          <PanelContent nodes={nodes} onUpdateNode={onUpdateNode} onDeleteNode={onDeleteNode} />
        </SheetContent>
      </Sheet>
    </>
  );
}
