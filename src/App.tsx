import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { AdjustmentPanel } from './components/AdjustmentPanel';
import { LayoutSettings } from './components/LayoutSettings';
import { MetadataForm } from './components/MetadataForm';
import { PreviewCanvas } from './components/PreviewCanvas';
import { PublishButton } from './components/PublishButton';
import type { Adjustments, Layout, Meta, PublishPayload } from './types';
import { mediaService } from './service/api';

const INITIAL_ADJUSTMENTS: Adjustments = {
  brightness: 100,
  contrast: 100,
  filter: 'none',
};

const INITIAL_LAYOUT: Layout = {
  aspect_ratio: '16:9',
  width: 1920,
  height: 1080,
};

const INITIAL_META: Meta = {
  title: '',
  alt: '',
};

export default function App() {
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [adjustments, setAdjustments] = useState<Adjustments>(INITIAL_ADJUSTMENTS);
  const [layout, setLayout] = useState<Layout>(INITIAL_LAYOUT);
  const [meta, setMeta] = useState<Meta>(INITIAL_META);
  
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0 });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [uploadedIds, setUploadedIds] = useState<Record<number, string>>({});

  const activeFile = imageFiles[currentIdx] || null;
  const activeId = uploadedIds[currentIdx] || null;

  const handleReset = () => {
    setAdjustments(INITIAL_ADJUSTMENTS);
    setLayout(INITIAL_LAYOUT);
    setMeta(INITIAL_META);
    setStatus('idle');
    setUploadedIds({});
  };

  const handlePublish = async () => {
    if (imageFiles.length === 0) return;

    setIsLoading(true);
    setStatus('idle');

    const payload: PublishPayload = {
      adjustments,
      layout,
      meta,
    };

    try {
      if (activeId) {
        // Update mode
        await mediaService.updateImage(activeId, payload);
      } else {
        // Initial publish mode
        setUploadProgress({ current: 0, total: imageFiles.length });
        for (let i = 0; i < imageFiles.length; i++) {
          setUploadProgress(prev => ({ ...prev, current: i + 1 }));
          const res = await mediaService.publishImage(imageFiles[i], payload);
          setUploadedIds(prev => ({ ...prev, [i]: res.id }));
        }
      }
      setStatus('success');
    } catch (err) {
      console.error('Publish failed:', err);
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-emerald-100 selection:text-emerald-900">
      <header className="sticky top-0 z-50 border-b border-zinc-100 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-5 w-5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <h1 className="text-lg font-black tracking-tight">PixelPublish</h1>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center space-x-2 rounded-full bg-zinc-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-600 transition-all hover:bg-zinc-200 active:scale-95"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset Edits</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Controls */}
          <div className="space-y-10 lg:col-span-4">
            <section className="relative space-y-8">
              <ImageUploader onImagesSelect={setImageFiles} selectedFiles={imageFiles} />
              
              {imageFiles.length > 1 && (
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase">Editing Image {currentIdx + 1} of {imageFiles.length}</label>
                  <div className="flex space-x-2 overflow-x-auto pb-2">
                    {imageFiles.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setCurrentIdx(idx);
                          setStatus('idle');
                        }}
                        className={`h-2 w-8 rounded-full transition-all ${currentIdx === idx ? 'bg-emerald-500' : 'bg-zinc-200'}`}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="relative">
                <div className={`space-y-8 transition-all duration-500 ${status === 'success' ? 'blur-sm pointer-events-none opacity-40' : ''}`}>
                  <AdjustmentPanel 
                    adjustments={adjustments} 
                    onChange={(u) => setAdjustments(prev => ({ ...prev, ...u }))} 
                  />
                  <LayoutSettings 
                    layout={layout} 
                    onChange={(u) => setLayout(prev => ({ ...prev, ...u }))} 
                  />
                  <MetadataForm 
                    meta={meta} 
                    onChange={(u) => setMeta(prev => ({ ...prev, ...u }))} 
                  />
                </div>

                {/* Success Overlay */}
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-3xl bg-white/60 backdrop-blur-sm p-6 text-center"
                    >
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <h3 className="mb-2 text-lg font-bold text-zinc-900">Successfully Published!</h3>
                      <p className="mb-6 text-sm text-zinc-500">Your image is now live on the media server.</p>
                      
                      <div className="flex w-full flex-col gap-3">
                        <button 
                          onClick={handleReset}
                          className="w-full rounded-xl bg-zinc-900 py-3 text-sm font-bold text-white transition-all hover:bg-zinc-800"
                        >
                          Upload New Image
                        </button>
                        <button 
                          onClick={() => setStatus('idle')}
                          className="w-full rounded-xl border border-zinc-200 bg-white py-3 text-sm font-bold text-zinc-600 transition-all hover:bg-zinc-50"
                        >
                          Edit Published Version
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </section>

            <div className="space-y-4">
              {status !== 'success' && (
                <PublishButton 
                  imageFile={activeFile} 
                  payload={{ adjustments, layout, meta }} 
                  onPublish={handlePublish}
                  isLoading={isLoading}
                  isUpdate={!!activeId}
                />
              )}

              {isLoading && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-zinc-400 uppercase">
                    <span>Uploading...</span>
                    <span>{uploadProgress.current} / {uploadProgress.total}</span>
                  </div>
                  <div className="h-1 w-full bg-zinc-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 transition-all duration-300" 
                      style={{ width: `${(uploadProgress.current / uploadProgress.total) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center space-x-3 rounded-2xl bg-emerald-50 p-4 text-emerald-700 border border-emerald-100"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <p className="text-sm font-medium">Image published successfully!</p>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center space-x-3 rounded-2xl bg-red-50 p-4 text-red-700 border border-red-100"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p className="text-sm font-medium">{errorMessage}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Preview */}
          <div className="lg:col-span-8">
            <div className="sticky top-32 space-y-4">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Live Output Preview</h2>
                {activeFile && (
                  <span className="text-[10px] font-mono text-zinc-400">
                    {layout.width} × {layout.height} • {layout.aspect_ratio}
                  </span>
                )}
              </div>
              <PreviewCanvas imageFile={activeFile} adjustments={adjustments} />
              
              <div className="rounded-2xl border border-zinc-100 bg-zinc-50/30 p-6">
                <h3 className="mb-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Payload Debugger</h3>
                <pre className="overflow-x-auto rounded-xl bg-zinc-900 p-4 text-[11px] font-mono text-emerald-400 shadow-xl">
                  {JSON.stringify({ adjustments, layout, meta }, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20 border-t border-zinc-100 py-12 text-center">
        <p className="text-xs font-medium text-zinc-400">
          Built for Senior Frontend Engineering Challenge • 2026
        </p>
      </footer>
    </div>
  );
}
