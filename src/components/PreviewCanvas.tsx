import React, { useMemo } from 'react';
import type { Adjustments } from '../types';

interface PreviewCanvasProps {
  imageFile: File | null;
  adjustments: Adjustments;
}

export const PreviewCanvas: React.FC<PreviewCanvasProps> = ({ imageFile, adjustments }) => {
  const imageUrl = useMemo(() => {
    if (!imageFile) return null;
    return URL.createObjectURL(imageFile);
  }, [imageFile]);

  const filterStyle = useMemo(() => {
    const { brightness, contrast, filter } = adjustments;
    let cssFilter = `brightness(${brightness}%) contrast(${contrast}%)`;
    
    if (filter === 'grayscale') cssFilter += ' grayscale(100%)';
    if (filter === 'sepia') cssFilter += ' sepia(100%)';
    if (filter === 'blur') cssFilter += ' blur(4px)';
    if (filter === 'invert') cssFilter += ' invert(100%)';
    if (filter === 'hue-rotate') cssFilter += ' hue-rotate(90deg)';
    
    return { filter: cssFilter };
  }, [adjustments]);

  return (
    <div className="relative flex min-h-100 w-full items-center justify-center overflow-hidden rounded-3xl bg-zinc-100 border border-zinc-200 shadow-inner">
      {!imageUrl ? (
        <div className="flex flex-col items-center space-y-3 text-zinc-400">
          <div className="rounded-full bg-zinc-200 p-4">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-sm font-medium">No image selected for preview</p>
        </div>
      ) : (
        <div className="relative p-8">
          <img
            src={imageUrl}
            alt="Preview"
            style={filterStyle}
            className="max-h-125 w-auto rounded-lg shadow-2xl transition-all duration-300 ease-out"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 rounded-full bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
            Live Preview
          </div>
        </div>
      )}
    </div>
  );
};
