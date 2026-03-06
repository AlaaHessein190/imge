import React from 'react';
import { Send, Loader2 } from 'lucide-react';
import type { PublishPayload } from '../types';

interface PublishButtonProps {
  imageFile: File | null;
  payload: PublishPayload;
  onPublish: () => Promise<void>;
  isLoading: boolean;
  isUpdate?: boolean;
}

export const PublishButton: React.FC<PublishButtonProps> = ({ imageFile, payload, onPublish, isLoading, isUpdate }) => {
  const isDisabled = !imageFile || !payload.meta.title || isLoading;

  return (
    <button
      onClick={onPublish}
      disabled={isDisabled}
      className={`flex w-full items-center justify-center space-x-2 rounded-2xl py-4 text-sm font-bold uppercase tracking-widest transition-all ${
        isDisabled
          ? 'cursor-not-allowed bg-zinc-100 text-zinc-400'
          : isUpdate 
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700'
            : 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:shadow-emerald-300 active:scale-[0.98]'
      }`}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>{isUpdate ? 'Updating...' : 'Publishing...'}</span>
        </>
      ) : (
        <>
          <Send className="h-4 w-4" />
          <span>{isUpdate ? 'Update Metadata' : 'Publish to Media API'}</span>
        </>
      )}
    </button>
  );
};
