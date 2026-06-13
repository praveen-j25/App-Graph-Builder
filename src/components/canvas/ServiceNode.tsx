import { memo, useState, useCallback } from 'react';
import { Handle, Position, useReactFlow, type NodeProps, type Node } from '@xyflow/react';
import { Settings, Cpu, HardDrive, Database, Globe, AlertTriangle, CheckCircle } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Slider } from '../ui/slider';
import type { ServiceNodeData } from '../../types';

type ServiceNodeType = Node<ServiceNodeData, 'service'>;

function ServiceNodeComponent({ id, data, selected }: NodeProps<ServiceNodeType>) {
  const { setNodes } = useReactFlow();
  const [activeTab, setActiveTab] = useState<'cpu' | 'memory' | 'disk' | 'region'>('cpu');

  const statusConfig = {
    healthy: { label: 'Success', variant: 'success' as const, icon: CheckCircle },
    degraded: { label: 'Degraded', variant: 'warning' as const, icon: AlertTriangle },
    down: { label: 'Error', variant: 'destructive' as const, icon: AlertTriangle },
  };

  const status = statusConfig[data.status];
  const StatusIcon = status.icon;
  const isDatabase = data.type === 'database';

  const handleSliderChange = useCallback((value: number[]) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            data: {
              ...node.data,
              sliderValue: value[0],
            },
          };
        }
        return node;
      })
    );
  }, [id, setNodes]);

  return (
    <div className={`service-node ${selected ? 'selected' : ''} ${data.status}`}>
      <Handle type="target" position={Position.Top} className="node-handle" />

      {/* Header */}
      <div className="service-node-header">
        <div className="service-node-title">
          <span className="service-node-icon">
            {isDatabase ? <Database className="h-4 w-4" /> : <Cpu className="h-4 w-4" />}
          </span>
          <span className="service-node-name">{data.name}</span>
        </div>
        <div className="service-node-actions">
          <Badge variant="outline" className="cost-badge">{data.cost}</Badge>
          <Settings className="h-4 w-4 text-zinc-500" />
        </div>
      </div>

      {/* Stats */}
      <div className="service-node-stats">
        <span className={activeTab === 'cpu' ? 'text-indigo-400 font-semibold' : ''}>CPU: {data.cpu}</span>
        <span className={activeTab === 'memory' ? 'text-indigo-400 font-semibold' : ''}>Mem: {data.memory}</span>
        <span className={activeTab === 'disk' ? 'text-indigo-400 font-semibold' : ''}>Disk: {data.disk}</span>
        <span className={activeTab === 'region' ? 'text-indigo-400 font-semibold' : ''}>Reg: {data.region}</span>
      </div>

      {/* Metric tabs */}
      <div className="service-node-tabs nodrag">
        <button
          className={`node-tab ${activeTab === 'cpu' ? 'active' : ''}`}
          type="button"
          onClick={() => setActiveTab('cpu')}
        >
          <Cpu className="h-3 w-3" />
          <span>CPU</span>
        </button>
        <button
          className={`node-tab ${activeTab === 'memory' ? 'active' : ''}`}
          type="button"
          onClick={() => setActiveTab('memory')}
        >
          <HardDrive className="h-3 w-3" />
          <span>Mem</span>
        </button>
        <button
          className={`node-tab ${activeTab === 'disk' ? 'active' : ''}`}
          type="button"
          onClick={() => setActiveTab('disk')}
        >
          <Database className="h-3 w-3" />
          <span>Disk</span>
        </button>
        <button
          className={`node-tab ${activeTab === 'region' ? 'active' : ''}`}
          type="button"
          onClick={() => setActiveTab('region')}
        >
          <Globe className="h-3 w-3" />
          <span>Reg</span>
        </button>
      </div>

      {/* Resource slider */}
      <div className="service-node-slider nodrag">
        <Slider
          value={[data.sliderValue]}
          onValueChange={handleSliderChange}
          max={100}
          step={1}
          className="node-slider"
        />
        <span className="slider-value">{data.sliderValue}%</span>
      </div>

      {/* Footer */}
      <div className="service-node-footer">
        <Badge variant={status.variant} className="status-badge">
          <StatusIcon className="h-3 w-3 mr-1" />
          {status.label}
        </Badge>
        <div className="provider-logo">
          <span className={`provider-text provider-${data.provider}`}>{data.provider}</span>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
}

export const ServiceNode = memo(ServiceNodeComponent);
