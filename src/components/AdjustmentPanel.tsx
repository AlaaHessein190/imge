import React from 'react';
import type { Adjustments } from '../types';

interface AdjustmentPanelProps {
  adjustments: Adjustments;
  onChange: (updates: Partial<Adjustments>) => void;
}

export const AdjustmentPanel: React.FC<AdjustmentPanelProps> = ({ adjustments, onChange }) => {
  const filters = ['none', 'grayscale', 'sepia', 'blur', 'invert', 'hue-rotate'];

  return (
    <div className="space-y-6 rounded-2xl border border-zinc-100 bg-zinc-50/50 p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Brightness</label>
          <span className="text-xs font-mono text-zinc-400">{adjustments.brightness}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="200"
          value={adjustments.brightness}
          onChange={(e) => onChange({ brightness: parseInt(e.target.value) })}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 accent-emerald-500"
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Contrast</label>
          <span className="text-xs font-mono text-zinc-400">{adjustments.contrast}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="200"
          value={adjustments.contrast}
          onChange={(e) => onChange({ contrast: parseInt(e.target.value) })}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 accent-emerald-500"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Filter</label>
        <select
          value={adjustments.filter}
          onChange={(e) => onChange({ filter: e.target.value })}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
        >
          {filters.map((f) => (
            <option key={f} value={f}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
