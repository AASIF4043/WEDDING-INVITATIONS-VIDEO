import React from 'react';
import { DEFAULT_MUSLIM_DATA, DEFAULT_NRI_DATA, DEFAULT_ROYAL_DATA } from '../data/prompts';
import { AspectRatio, CustomerData, PromptLayerMode, TargetTool } from '../types';

interface CustomizerPanelProps {
  data: CustomerData;
  onChange: (next: CustomerData) => void;
}

const TOOL_OPTIONS: { id: TargetTool; label: string }[] = [
  { id: 'universal', label: 'Universal (All Tools)' },
  { id: 'veo', label: 'Google Veo 3' },
  { id: 'seedance', label: 'Seedance Beats' },
  { id: 'kling', label: 'Kling / Runway / Sora' },
];

export const CustomizerPanel: React.FC<CustomizerPanelProps> = ({ data, onChange }) => {
  const updateField = <K extends keyof CustomerData>(key: K, value: CustomerData[K]) => {
    const manualContentKeys: (keyof CustomerData)[] = [
      'greetingTitle',
      'groomName',
      'brideName',
      'groomParents',
      'brideParents',
      'weddingDate',
      'eventTime',
      'venueName',
      'eventsTimeline',
      'dressCode',
    ];
    if (manualContentKeys.includes(key)) {
      onChange({ ...data, [key]: value, autoMatchBySection: false });
      return;
    }
    onChange({ ...data, [key]: value });
  };

  return (
    <section id="customizer" className="border-b border-[#E5DFD5] bg-white py-12">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">
              Live Customer Data Engine
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#181615]">
              Customize All 50 Prompts in One Place
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A544E]">
              Enter client details below to live-update all 4 collections—or toggle Clean Zero-Text Background Mode to avoid AI spelling mistakes on long Indian &amp; Muslim names.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...DEFAULT_MUSLIM_DATA,
                  targetTool: data.targetTool,
                  aspectRatio: data.aspectRatio,
                  layerMode: data.layerMode,
                })
              }
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                data.templateMode === 'custom' && data.groomName === DEFAULT_MUSLIM_DATA.groomName
                  ? 'border-[#124E3F] bg-[#124E3F] text-white'
                  : 'border-[#DED7CC] bg-[#FAF8F5] text-[#35302C] hover:border-[#124E3F]'
              }`}
            >
              Muslim Nikah Sample
            </button>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...DEFAULT_ROYAL_DATA,
                  targetTool: data.targetTool,
                  aspectRatio: data.aspectRatio,
                  layerMode: data.layerMode,
                })
              }
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                data.templateMode === 'custom' && data.groomName === DEFAULT_ROYAL_DATA.groomName
                  ? 'border-[#124E3F] bg-[#124E3F] text-white'
                  : 'border-[#DED7CC] bg-[#FAF8F5] text-[#35302C] hover:border-[#124E3F]'
              }`}
            >
              Royal Palace Sample
            </button>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...DEFAULT_NRI_DATA,
                  targetTool: data.targetTool,
                  aspectRatio: data.aspectRatio,
                  layerMode: data.layerMode,
                })
              }
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                data.templateMode === 'custom' && data.groomName === DEFAULT_NRI_DATA.groomName
                  ? 'border-[#124E3F] bg-[#124E3F] text-white'
                  : 'border-[#DED7CC] bg-[#FAF8F5] text-[#35302C] hover:border-[#124E3F]'
              }`}
            >
              NRI Destination Sample
            </button>
            <button
              type="button"
              onClick={() => updateField('autoMatchBySection', !data.autoMatchBySection)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                data.autoMatchBySection
                  ? 'border-[#124E3F] bg-[#124E3F] text-white'
                  : 'border-[#DED7CC] bg-[#FAF8F5] text-[#35302C] hover:border-[#124E3F]'
              }`}
            >
              {data.autoMatchBySection ? 'Auto-Match By Section: ON' : 'Auto-Match By Section: OFF'}
            </button>
            <button
              type="button"
              onClick={() =>
                updateField(
                  'templateMode',
                  data.templateMode === 'placeholders' ? 'custom' : 'placeholders'
                )
              }
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                data.templateMode === 'placeholders'
                  ? 'border-[#B68B3C] bg-[#B68B3C] text-white'
                  : 'border-[#DED7CC] bg-[#FAF8F5] text-[#35302C] hover:border-[#B68B3C]'
              }`}
            >
              {data.templateMode === 'placeholders' ? 'Template Mode: Active [TAGS]' : '[PLACEHOLDER] Mode'}
            </button>
          </div>
        </div>

        {/* Format Controls Row */}
        <div className="mt-8 flex flex-col gap-4 border-y border-[#ECE6DC] py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-[#5A544E]">Tool:</span>
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F4F0EA] p-1">
              {TOOL_OPTIONS.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => updateField('targetTool', tool.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    data.targetTool === tool.id
                      ? 'bg-white text-[#181615] shadow-xs'
                      : 'text-[#5A544E] hover:text-[#181615]'
                  }`}
                >
                  {tool.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Pro Studio Zero-Text Background Mode */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-[#5A544E]">Workflow:</span>
              <div className="flex items-center gap-1 rounded-lg bg-[#F4F0EA] p-1">
                {(
                  [
                    { id: 'all-in-one', label: 'AI Text + Video' },
                    { id: 'clean-bg', label: 'Zero-Text BG + CapCut Sheet' },
                  ] as { id: PromptLayerMode; label: string }[]
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => updateField('layerMode', mode.id)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      data.layerMode === mode.id
                        ? 'bg-white text-[#124E3F] shadow-xs'
                        : 'text-[#5A544E] hover:text-[#181615]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-[#F4F0EA] p-1">
              {(['9:16', '16:9'] as AspectRatio[]).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => updateField('aspectRatio', ratio)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    data.aspectRatio === ratio
                      ? 'bg-white text-[#181615] shadow-xs'
                      : 'text-[#5A544E] hover:text-[#181615]'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Form Inputs */}
        {data.templateMode === 'placeholders' ? (
          <div className="mt-6 rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] p-6">
            <p className="text-sm font-medium text-[#181615]">
              Raw Customer Template Mode is active.
            </p>
            <p className="mt-1 text-sm text-[#5A544E]">
              Every prompt across all 4 sections, the PDF Manual, and the TXT/JSON bundle keeps universal <code className="font-mono text-xs text-[#124E3F]">[BRACKETED_PLACEHOLDERS]</code> intact so your buyers can replace them with their own client details.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="block">
              <span className="text-xs font-medium text-[#5A544E]">Opening Blessing / Title</span>
              <input
                type="text"
                value={data.greetingTitle}
                onChange={(e) => updateField('greetingTitle', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#5A544E]">Groom Name</span>
              <input
                type="text"
                value={data.groomName}
                onChange={(e) => updateField('groomName', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#5A544E]">Bride Name</span>
              <input
                type="text"
                value={data.brideName}
                onChange={(e) => updateField('brideName', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#5A544E]">Groom Parents</span>
              <input
                type="text"
                value={data.groomParents}
                onChange={(e) => updateField('groomParents', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#5A544E]">Bride Parents</span>
              <input
                type="text"
                value={data.brideParents}
                onChange={(e) => updateField('brideParents', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#5A544E]">Main Ceremony Date</span>
              <input
                type="text"
                value={data.weddingDate}
                onChange={(e) => updateField('weddingDate', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#5A544E]">Ceremony Time</span>
              <input
                type="text"
                value={data.eventTime}
                onChange={(e) => updateField('eventTime', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#5A544E]">Palace / Destination Venue</span>
              <input
                type="text"
                value={data.venueName}
                onChange={(e) => updateField('venueName', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#5A544E]">Dress Code</span>
              <input
                type="text"
                value={data.dressCode}
                onChange={(e) => updateField('dressCode', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block sm:col-span-2 lg:col-span-3">
              <span className="text-xs font-medium text-[#5A544E]">Events Timeline (Multi-Day Functions)</span>
              <input
                type="text"
                value={data.eventsTimeline}
                onChange={(e) => updateField('eventsTimeline', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />
            </label>
          </div>
        )}
      </div>
    </section>
  );
};
