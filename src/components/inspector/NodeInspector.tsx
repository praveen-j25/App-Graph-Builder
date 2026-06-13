import { CheckCircle, AlertTriangle, XCircle, Database, Cpu, Trash2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ConfigTab } from './ConfigTab';
import { RuntimeTab } from './RuntimeTab';
import { useAppStore } from '../../store/app-store';
import type { ServiceNodeData } from '../../types';

interface NodeInspectorProps {
  nodeData: ServiceNodeData;
  onUpdate: (updates: Partial<ServiceNodeData>) => void;
  onDelete: () => void;
}

export function NodeInspector({ nodeData, onUpdate, onDelete }: NodeInspectorProps) {
  const activeTab = useAppStore((s) => s.activeInspectorTab);
  const setActiveTab = useAppStore((s) => s.setActiveInspectorTab);

  const statusConfig = {
    healthy: { label: 'Healthy', variant: 'success' as const, icon: CheckCircle, color: '#10b981' },
    degraded: { label: 'Degraded', variant: 'warning' as const, icon: AlertTriangle, color: '#f59e0b' },
    down: { label: 'Down', variant: 'destructive' as const, icon: XCircle, color: '#ef4444' },
  };

  const status = statusConfig[nodeData.status];
  const StatusIcon = status.icon;
  const isDatabase = nodeData.type === 'database';

  return (
    <div className="node-inspector">
      {/* Header */}
      <div className="inspector-header">
        <div className="flex justify-between items-start w-full gap-2">
          <div className="inspector-node-info">
            <div className="inspector-node-icon" style={{ color: isDatabase ? '#a78bfa' : '#60a5fa' }}>
              {isDatabase ? <Database className="h-5 w-5" /> : <Cpu className="h-5 w-5" />}
            </div>
            <div>
              <h3 className="inspector-node-name">{nodeData.name}</h3>
              <span className="inspector-node-type">{nodeData.type === 'database' ? 'Database' : 'Service'} Node</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-zinc-500 hover:text-red-400 hover:bg-red-950/20"
              onClick={onDelete}
              title="Delete node"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <Badge variant={status.variant} className="inspector-status-pill shrink-0">
              <StatusIcon className="h-3.5 w-3.5 mr-1" style={{ color: status.color }} />
              {status.label}
            </Badge>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="inspector-tabs">
        <TabsList className="w-full">
          <TabsTrigger value="config" className="flex-1">Config</TabsTrigger>
          <TabsTrigger value="runtime" className="flex-1">Runtime</TabsTrigger>
        </TabsList>

        <TabsContent value="config">
          <ConfigTab data={nodeData} onUpdate={onUpdate} />
        </TabsContent>

        <TabsContent value="runtime">
          <RuntimeTab data={nodeData} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
