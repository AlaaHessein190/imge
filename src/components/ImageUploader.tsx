import React, { useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';

interface ImageUploaderProps {
  onImagesSelect: (files: File[]) => void;
  selectedFiles: File[];
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImagesSelect, selectedFiles }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const validFiles = Array.from(files).filter(f => f.type.startsWith('image/'));
    onImagesSelect([...selectedFiles, ...validFiles]);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="space-y-4">
      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500">Image Source</label>
      {selectedFiles.length === 0 ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`group relative flex h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all ${
            isDragging ? 'border-emerald-500 bg-emerald-50/50' : 'border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            multiple
            onChange={(e) => handleFiles(e.target.files)}
          />
          <div className="flex flex-col items-center space-y-2 text-zinc-400 group-hover:text-zinc-500">
            <Upload className="h-8 w-8" />
            <span className="text-sm font-medium">Click or drag images here</span>
            <span className="text-xs">Select multiple images to edit</span>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-zinc-400 uppercase">{selectedFiles.length} Images Selected</span>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="text-[10px] font-bold text-emerald-600 uppercase hover:underline"
            >
              Add More
            </button>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              multiple
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {selectedFiles.map((file, idx) => (
              <div key={idx} className="group relative aspect-square rounded-lg bg-zinc-100 overflow-hidden border border-zinc-200">
                <img 
                  src={URL.createObjectURL(file)} 
                  className="h-full w-full object-cover"
                  alt="thumb"
                />
                <button
                  onClick={() => onImagesSelect(selectedFiles.filter((_, i) => i !== idx))}
                  className="absolute top-1 right-1 rounded-full bg-black/50 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
