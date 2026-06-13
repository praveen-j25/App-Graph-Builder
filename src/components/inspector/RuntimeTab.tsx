import { Cpu, HardDrive, Database, Globe, Activity } from 'lucide-react';
import { Badge } from '../ui/badge';
import type { ServiceNodeData } from '../../types';

interface RuntimeTabProps {
  data: ServiceNodeData;
}

export function RuntimeTab({ data }: RuntimeTabProps) {
  const statusConfig = {
    healthy: { label: 'Healthy', variant: 'success' as const },
    degraded: { label: 'Degraded', variant: 'warning' as const },
    down: { label: 'Down', variant: 'destructive' as const },
  };

  const status = statusConfig[data.status];

  return (
    <div className="runtime-tab">
      {/* Status */}
      <div className="runtime-section">
        <h4 className="runtime-section-title">
          <Activity className="h-4 w-4" />
          Status
        </h4>
        <Badge variant={status.variant} className="text-sm px-3 py-1">
          {status.label}
        </Badge>
      </div>

      {/* Metrics Grid */}
      <div className="runtime-section">
        <h4 className="runtime-section-title">Metrics</h4>
        <div className="runtime-metrics">
          <div className="metric-card">
            <Cpu className="h-4 w-4 text-blue-400" />
            <div className="metric-info">
              <span className="metric-label">CPU</span>
              <span className="metric-value">{data.cpu}</span>
            </div>
          </div>

          <div className="metric-card">
            <HardDrive className="h-4 w-4 text-green-400" />
            <div className="metric-info">
              <span className="metric-label">Memory</span>
              <span className="metric-value">{data.memory}</span>
            </div>
          </div>

          <div className="metric-card">
            <Database className="h-4 w-4 text-purple-400" />
            <div className="metric-info">
              <span className="metric-label">Disk</span>
              <span className="metric-value">{data.disk}</span>
            </div>
          </div>

          <div className="metric-card">
            <Globe className="h-4 w-4 text-amber-400" />
            <div className="metric-info">
              <span className="metric-label">Region</span>
              <span className="metric-value">{data.region}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Allocation */}
      <div className="runtime-section">
        <h4 className="runtime-section-title">Resource Allocation</h4>
        <div className="runtime-allocation">
          <div className="allocation-bar-bg">
            <div
              className="allocation-bar-fill"
              style={{ width: `${data.sliderValue}%` }}
            />
          </div>
          <span className="allocation-value">{data.sliderValue}%</span>
        </div>
      </div>
    </div>
  );
}
