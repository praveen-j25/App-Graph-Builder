import { useCallback, useState } from 'react';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Slider } from '../ui/slider';
import type { ServiceNodeData } from '../../types';

interface ConfigTabProps {
  data: ServiceNodeData;
  onUpdate: (updates: Partial<ServiceNodeData>) => void;
}

export function ConfigTab({ data, onUpdate }: ConfigTabProps) {
  // Local state for cost so we can validate on blur rather than on every keystroke
  const [costDraft, setCostDraft] = useState(data.cost);
  // Keep draft in sync when a different node is selected
  const prevCost = data.cost;
  if (costDraft !== prevCost && document.activeElement?.getAttribute('data-field') !== 'cost') {
    setCostDraft(prevCost);
  }

  const handleNameChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onUpdate({ name: e.target.value });
    },
    [onUpdate]
  );

  const handleDescriptionChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onUpdate({ description: e.target.value });
    },
    [onUpdate]
  );

  const handleCostChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setCostDraft(e.target.value);
  }, []);

  const handleCostBlur = useCallback(() => {
    const trimmed = costDraft.trim();
    if (!trimmed) {
      // Don't allow empty — revert
      setCostDraft(data.cost);
      return;
    }
    onUpdate({ cost: trimmed });
  }, [costDraft, data.cost, onUpdate]);

  const handleSliderChange = useCallback(
    (value: number[]) => {
      onUpdate({ sliderValue: value[0] });
    },
    [onUpdate]
  );

  const handleNumericChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = Math.min(100, Math.max(0, Number(e.target.value) || 0));
      onUpdate({ sliderValue: val });
    },
    [onUpdate]
  );

  return (
    <div className="config-tab">
      {/* Node name */}
      <div className="inspector-field">
        <label className="inspector-label">Node Name</label>
        <Input
          value={data.name}
          onChange={handleNameChange}
          placeholder="Enter node name"
        />
      </div>

      {/* Description */}
      <div className="inspector-field">
        <label className="inspector-label">Description</label>
        <Textarea
          value={data.description}
          onChange={handleDescriptionChange}
          placeholder="Enter description..."
          rows={3}
        />
      </div>

      {/* Cost */}
      <div className="inspector-field">
        <label className="inspector-label">Cost</label>
        <Input
          value={costDraft}
          onChange={handleCostChange}
          onBlur={handleCostBlur}
          placeholder="e.g. $0.03/HR"
          data-field="cost"
          title="Edit cost (e.g. $0.05/HR)"
        />
      </div>

      {/* Synced slider + numeric input */}
      <div className="inspector-field">
        <label className="inspector-label">Resource Allocation</label>
        <div className="slider-sync-group">
          <Slider
            value={[data.sliderValue]}
            onValueChange={handleSliderChange}
            max={100}
            step={1}
            className="flex-1"
          />
          <Input
            type="number"
            value={data.sliderValue}
            onChange={handleNumericChange}
            min={0}
            max={100}
            className="slider-numeric-input"
          />
        </div>
      </div>

      {/* Provider */}
      <div className="inspector-field">
        <label className="inspector-label">Provider</label>
        <select
          value={data.provider}
          onChange={(e) => onUpdate({ provider: e.target.value })}
          className="provider-select"
        >
          <option value="aws">AWS</option>
          <option value="gcp">Google Cloud</option>
          <option value="azure">Microsoft Azure</option>
        </select>
      </div>
    </div>
  );
}
