import React, { useEffect, useState } from 'react';
import { Film, Sparkles } from 'lucide-react';
import { CustomerData, WeddingPrompt } from '../types';
import { PersonalWeddingVideo } from './PersonalWeddingVideo';

interface PromptVideoPreviewProps {
  prompt: WeddingPrompt;
  customerData: CustomerData;
  compact?: boolean;
  defaultMode?: 'showcase' | 'custom';
}

export const PromptVideoPreview: React.FC<PromptVideoPreviewProps> = ({
  prompt,
  customerData,
  compact = false,
  defaultMode = 'showcase',
}) => {
  const hasUploadedReference = prompt.category === 'signature' && Boolean(prompt.showcaseVideoFile);
  const [viewMode, setViewMode] = useState<'showcase' | 'custom'>(
    hasUploadedReference ? defaultMode : 'custom'
  );

  useEffect(() => {
    setViewMode(hasUploadedReference ? defaultMode : 'custom');
  }, [prompt.id, hasUploadedReference, defaultMode]);

  const frameClass =
    customerData.aspectRatio === '16:9'
      ? 'aspect-video w-full'
      : compact
        ? 'aspect-[9/16] max-h-[340px] w-full max-w-[205px]'
        : 'aspect-[9/16] max-h-[420px] w-full max-w-[245px]';

  const personalCollectionLabel =
    prompt.category === 'muslim'
      ? 'Muslim Nikah Reel'
      : prompt.category === 'royal'
        ? 'Royal Palace Reel'
        : prompt.category === 'nri'
          ? 'NRI Destination Reel'
          : 'Live 5-Scene Invite';

  return (
    <div className="space-y-3">
      {/* Header / Mode Switcher */}
      <div className="flex items-center justify-between gap-2">
        {hasUploadedReference ? (
          <div className="flex items-center gap-1 rounded-lg bg-[#EFEAE2] p-1">
            <button
              type="button"
              onClick={() => setViewMode('showcase')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'showcase'
                  ? 'bg-white text-[#181615] shadow-xs'
                  : 'text-[#5A544E] hover:text-[#181615]'
              }`}
            >
              <Film className="h-3 w-3" />
              Reference Reel
            </button>
            <button
              type="button"
              onClick={() => setViewMode('custom')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'custom'
                  ? 'bg-white text-[#181615] shadow-xs'
                  : 'text-[#5A544E] hover:text-[#181615]'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              Live 5-Scene Invite
            </button>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFEAE2] px-3 py-1.5 text-[11px] font-semibold text-[#124E3F]">
            <Sparkles className="h-3 w-3" />
            {personalCollectionLabel}
          </span>
        )}

        <span className="font-mono text-[11px] text-[#68625C]">
          {hasUploadedReference && viewMode === 'showcase'
            ? prompt.showcaseLabel
            : '22s · 6-Scene Hold'}
        </span>
      </div>

      {/* Showcase Video (Signature Only) vs Personal Community Video Engine */}
      {hasUploadedReference && viewMode === 'showcase' ? (
        <div
          className={`relative mx-auto overflow-hidden rounded-xl border border-[#DCD4C8] bg-[#181615] ${frameClass}`}
        >
          <video
            key={prompt.showcaseVideoFile}
            src={prompt.showcaseVideoFile}
            autoPlay
            loop
            muted
            controls
            playsInline
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <PersonalWeddingVideo
          prompt={prompt}
          customerData={customerData}
          compact={compact}
          showControls
        />
      )}
    </div>
  );
};
