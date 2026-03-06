import React from 'react';
import type { Meta } from '../types';

interface MetadataFormProps {
  meta: Meta;
  onChange: (updates: Partial<Meta>) => void;
}

export const MetadataForm: React.FC<MetadataFormProps> = ({ meta, onChange }) => {
  return (
    <div className="space-y-4">
      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500">Metadata</label>
      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-zinc-400 uppercase">Title</label>
          <input
            type="text"
            placeholder="e.g. Summer Sunset"
            value={meta.title}
            onChange={(e) => onChange({ title: e.target.value })}
            className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 outline-none placeholder:text-zinc-300"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-zinc-400 uppercase">Alt Text</label>
          <textarea
            placeholder="Describe the image for accessibility..."
            value={meta.alt}
            onChange={(e) => onChange({ alt: e.target.value })}
            rows={2}
            className="w-full resize-none rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 outline-none placeholder:text-zinc-300"
          />
        </div>
      </div>
    </div>
  );
};
