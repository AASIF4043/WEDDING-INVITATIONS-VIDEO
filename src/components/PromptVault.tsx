import React, { useMemo, useState } from 'react';
import { Check, Copy, Film, Search, SlidersHorizontal, X } from 'lucide-react';
import { COLLECTION_SECTIONS, WEDDING_PROMPTS } from '../data/prompts';
import { CustomerData, PromptCategory, WeddingPrompt } from '../types';
import { buildCrispPromptBundle, formatPromptForTool, resolveDataForPrompt } from '../utils/promptFormatter';
import { PersonalWeddingVideo } from './PersonalWeddingVideo';
import { PromptVideoPreview } from './PromptVideoPreview';

interface PromptVaultProps {
  customerData: CustomerData;
}

type CategoryFilter = 'all' | PromptCategory;

export const PromptVault: React.FC<PromptVaultProps> = ({ customerData }) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activePrompt, setActivePrompt] = useState<WeddingPrompt | null>(null);

  const visibleSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COLLECTION_SECTIONS.filter((sec) => filter === 'all' || sec.id === filter)
      .map((sec) => {
        const items = WEDDING_PROMPTS.filter((p) => {
          if (p.category !== sec.id) return false;
          if (!q) return true;
          return (
            p.title.toLowerCase().includes(q) ||
            p.subtitle.toLowerCase().includes(q) ||
            p.styleTag.toLowerCase().includes(q) ||
            p.paletteName.toLowerCase().includes(q) ||
            p.number.toLowerCase().includes(q)
          );
        });
        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [filter, searchQuery]);

  const handleCopy = async (prompt: WeddingPrompt) => {
    const formatted = formatPromptForTool(prompt, customerData);
    await navigator.clipboard.writeText(formatted);
    setCopiedId(prompt.id);
    setTimeout(() => setCopiedId((prev) => (prev === prompt.id ? null : prev)), 1800);
  };

  return (
    <section id="vault" className="py-14">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">
              50 Copyright-Free Cinematic Styles · 4 Dedicated Collections
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#181615]">
              Structured Prompt Vault
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#5A544E]">
              Every prompt is shortened for fast AI generation and includes a 22s timeline with Date Reveal animation, Wedding Festivals carousel, Bride &amp; Groom photo sections, and 2.5s reading holds.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#857D75]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search style, city, motif..."
                className="w-full rounded-lg border border-[#DCD4C8] bg-white py-2 pl-9 pr-3 text-sm text-[#181615] placeholder:text-[#857D75] focus:border-[#124E3F] focus:outline-none sm:w-56"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EFEAE2] p-1">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === 'all' ? 'bg-white text-[#181615] shadow-xs' : 'text-[#5A544E] hover:text-[#181615]'
                }`}
              >
                All 50
              </button>
              <button
                type="button"
                onClick={() => setFilter('signature')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === 'signature' ? 'bg-white text-[#181615] shadow-xs' : 'text-[#5A544E] hover:text-[#181615]'
                }`}
              >
                20 Signature
              </button>
              <button
                type="button"
                onClick={() => setFilter('muslim')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === 'muslim' ? 'bg-white text-[#181615] shadow-xs' : 'text-[#5A544E] hover:text-[#181615]'
                }`}
              >
                10 Muslim
              </button>
              <button
                type="button"
                onClick={() => setFilter('royal')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === 'royal' ? 'bg-white text-[#181615] shadow-xs' : 'text-[#5A544E] hover:text-[#181615]'
                }`}
              >
                10 Royal
              </button>
              <button
                type="button"
                onClick={() => setFilter('nri')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === 'nri' ? 'bg-white text-[#181615] shadow-xs' : 'text-[#5A544E] hover:text-[#181615]'
                }`}
              >
                10 NRI Global
              </button>
            </div>
          </div>
        </div>

        {/* Section Quick-Jump Bar */}
        {filter === 'all' && !searchQuery.trim() && (
          <div className="mt-6 grid grid-cols-1 gap-3 border-y border-[#E5DFD5] py-4 sm:grid-cols-2 lg:grid-cols-4">
            {COLLECTION_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#section-${sec.id}`}
                className="group flex items-baseline justify-between rounded-lg border border-transparent px-3 py-2 transition-colors hover:border-[#DCD4C8] hover:bg-white"
              >
                <div>
                  <p className="text-xs font-semibold text-[#124E3F] group-hover:underline">
                    {sec.title}
                  </p>
                  <p className="text-[11px] text-[#68625C]">{sec.kicker}</p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#181615] tabular-nums">
                  {sec.count}
                </span>
              </a>
            ))}
          </div>
        )}

        {visibleSections.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E5DFD5] bg-white p-10 text-center">
            <p className="text-sm font-medium text-[#181615]">No styles matched your search.</p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearchQuery('');
              }}
              className="mt-3 rounded-lg border border-[#DCD4C8] px-4 py-2 text-xs font-medium text-[#181615] hover:border-[#124E3F] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-16">
            {visibleSections.map((section) => (
              <div key={section.id} id={`section-${section.id}`} className="scroll-mt-24">
                <div className="flex flex-col gap-2 border-b border-[#DCD4C8] pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">
                      {section.kicker}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#181615] sm:text-3xl">
                      {section.title}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-[#5A544E]">{section.description}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#124E3F] tabular-nums whitespace-nowrap shrink-0">
                    {section.items.length} Styles Ready
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {section.items.map((prompt) => {
                    const isCopied = copiedId === prompt.id;
                    const crispBundle = buildCrispPromptBundle(prompt, customerData);
                    const previewText = crispBundle.veoPrompt;

                    return (
                      <article
                        key={prompt.id}
                        className="flex flex-col justify-between rounded-xl border border-[#E5DFD5] bg-white p-6 transition-colors hover:border-[#C9BFB0]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2 text-xs text-[#68625C] tabular-nums">
                              <span
                                className="inline-block h-2.5 w-2.5 rounded-xs shrink-0"
                                style={{ backgroundColor: prompt.accentHex }}
                                aria-hidden="true"
                              />
                              <span className="font-mono font-medium text-[#181615]">
                                {prompt.number}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{prompt.styleTag}</span>
                            </div>
                            <span className="text-xs font-mono text-[#7C756D] whitespace-nowrap shrink-0">
                              {customerData.aspectRatio}
                            </span>
                          </div>

                          <div className="mt-4 flex items-start gap-4">
                            {/* Collection-Authentic Reel Thumbnail */}
                            <button
                              type="button"
                              onClick={() => setActivePrompt(prompt)}
                              title="Play Preview Video & Inspect Prompt"
                              className="relative w-20 shrink-0 overflow-hidden rounded-lg border border-[#DCD4C8] bg-[#181615] aspect-[9/16] group cursor-pointer text-left"
                            >
                              {prompt.category === 'signature' && prompt.showcaseVideoFile ? (
                                <video
                                  src={prompt.showcaseVideoFile}
                                  muted
                                  playsInline
                                  preload="metadata"
                                  className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                                />
                              ) : (
                                <PersonalWeddingVideo
                                  prompt={prompt}
                                  customerData={customerData}
                                  thumbnail
                                  showControls={false}
                                />
                              )}
                            </button>

                            <div className="min-w-0 flex-1">
                              <h4 className="font-serif text-2xl font-semibold tracking-tight text-[#181615]">
                                {prompt.title}
                              </h4>
                              <p className="mt-1 text-xs leading-relaxed text-[#5A544E]">
                                {prompt.subtitle}
                              </p>
                              <div className="mt-3 space-y-1 text-[11px] text-[#5A544E]">
                                <p className="line-clamp-2">
                                  <strong className="text-[#181615]">FX:</strong> {prompt.specialEffects}
                                </p>
                                <p className="line-clamp-1">
                                  <strong className="text-[#181615]">SFX:</strong> {prompt.sfxTimestamps}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 rounded-lg border border-[#EAE3D8] bg-[#FAF8F5] p-3.5 font-mono text-xs leading-relaxed text-[#181615] line-clamp-4">
                            {previewText}
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#F0EAE0] pt-4">
                          <button
                            type="button"
                            onClick={() => setActivePrompt(prompt)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#124E3F] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Film className="h-3.5 w-3.5" />
                            Watch Demo &amp; Full Prompt
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopy(prompt)}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isCopied
                                ? 'bg-[#124E3F] text-white'
                                : 'bg-[#181615] text-[#FAF8F5] hover:bg-[#2F2B28]'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy Prompt
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Prompt Showcase Video & Inspector Modal */}
      {activePrompt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181615]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#DCD4C8] bg-[#FAF8F5] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DFD5] bg-white px-6 py-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#68625C]">
                  <span className="font-mono font-semibold text-[#181615]">
                    Style {activePrompt.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePrompt.styleTag}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePrompt.paletteName}</span>
                </div>
                <h3 id="modal-title" className="mt-1 font-serif text-2xl font-semibold text-[#181615]">
                  {activePrompt.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActivePrompt(null)}
                aria-label="Close Inspector"
                className="rounded-lg border border-[#DCD4C8] bg-white p-2 text-[#5A544E] hover:text-[#181615] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left: Showcase Video + Live 5-Scene Custom Demo */}
                <div className="rounded-xl border border-[#E5DFD5] bg-white p-5 lg:col-span-5">
                  <PromptVideoPreview
                    prompt={activePrompt}
                    customerData={customerData}
                    defaultMode="showcase"
                  />

                  <div className="mt-4 space-y-2 border-t border-[#F0EAE0] pt-4 text-xs text-[#5A544E]">
                    <p>
                      <strong className="text-[#181615]">Why This Converts:</strong>{' '}
                      {activePrompt.upgradeHighlight}
                    </p>
                    <p>
                      <strong className="text-[#181615]">Camera &amp; Lens:</strong>{' '}
                      {activePrompt.cameraAndLens}
                    </p>
                    <p>
                      <strong className="text-[#181615]">Royalty-Free Music:</strong>{' '}
                      {activePrompt.audioCue}
                    </p>
                    <p>
                      <strong className="text-[#181615]">SFX Sync Points:</strong>{' '}
                      {activePrompt.sfxTimestamps}
                    </p>
                  </div>
                </div>

                {/* Right: Copy-Paste Structured Prompt */}
                <div className="flex flex-col rounded-xl border border-[#E5DFD5] bg-white p-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0EAE0] pb-3">
                    <div>
                      <h4 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#181615]">
                        <SlidersHorizontal className="h-3.5 w-3.5 text-[#124E3F]" />
                        Ready-to-Paste Prompt ({customerData.targetTool.toUpperCase()})
                      </h4>
                      <p className="text-xs text-[#68625C]">
                        {(() => {
                          const modalData = resolveDataForPrompt(activePrompt, customerData);
                          if (customerData.layerMode === 'clean-bg') {
                            return 'Zero-Text 8K Background + CapCut Typography Sheet (0% Spelling Error Mode)';
                          }
                          if (customerData.templateMode === 'placeholders') {
                            return 'Universal [PLACEHOLDER] format for customer self-editing.';
                          }
                          return `Live customized for ${modalData.groomName} & ${modalData.brideName}.`;
                        })()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(activePrompt)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#124E3F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D3A2F] cursor-pointer"
                    >
                      {copiedId === activePrompt.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Ready Prompt
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="mt-4 flex-1 whitespace-pre-wrap rounded-lg bg-[#FAF8F5] p-4 font-mono text-xs leading-relaxed text-[#181615]">
                    {formatPromptForTool(activePrompt, customerData)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
