import React from 'react';
import type { Layout } from '../types';

interface LayoutSettingsProps {
  layout: Layout;
  onChange: (updates: Partial<Layout>) => void;
}

export const LayoutSettings: React.FC<LayoutSettingsProps> = ({ layout, onChange }) => {
  const ratios = ['1:1', '4:3', '16:9', 'Custom'];

  return (
    <div className="space-y-4">
      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500">Layout & Dimensions</label>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-zinc-400 uppercase">Width (px)</label>
          <input
            type="number"
            value={layout.width}
            onChange={(e) => onChange({ width: parseInt(e.target.value) || 0 })}
            className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-zinc-400 uppercase">Height (px)</label>
          <input
            type="number"
            value={layout.height}
            onChange={(e) => onChange({ height: parseInt(e.target.value) || 0 })}
            className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 outline-none"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <label className="text-[10px] font-semibold text-zinc-400 uppercase">Aspect Ratio</label>
        <div className="flex flex-wrap gap-2">
          {ratios.map((r) => (
            <button
              key={r}
              onClick={() => onChange({ aspect_ratio: r })}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                layout.aspect_ratio === r
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
