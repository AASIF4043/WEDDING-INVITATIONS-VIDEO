import { useState } from 'react';
import { ArrowDown, Check, Copy, Download } from 'lucide-react';
import { CustomizerPanel } from './components/CustomizerPanel';
import { Header } from './components/Header';
import { ManualSection } from './components/ManualSection';
import { MarketplaceKit } from './components/MarketplaceKit';
import { PromptVault } from './components/PromptVault';
import { PromptVideoPreview } from './components/PromptVideoPreview';
import { DEFAULT_MUSLIM_DATA, WEDDING_PROMPTS } from './data/prompts';
import { CustomerData } from './types';
import { generatePdfManual } from './utils/pdfManualGenerator';
import { formatPromptForTool } from './utils/promptFormatter';

export function App() {
  const [customerData, setCustomerData] = useState<CustomerData>(DEFAULT_MUSLIM_DATA);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [heroCopied, setHeroCopied] = useState(false);

  const featuredPrompt = WEDDING_PROMPTS[heroSlideIndex];

  const handleDownloadPdf = () => {
    generatePdfManual(customerData, true);
  };

  const handleDownloadTemplatePdf = () => {
    generatePdfManual({ ...customerData, templateMode: 'placeholders' }, true);
  };

  const handleCopyFeatured = async () => {
    await navigator.clipboard.writeText(formatPromptForTool(featuredPrompt, customerData));
    setHeroCopied(true);
    setTimeout(() => setHeroCopied(false), 1800);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F5] text-[#181615]">
      <Header onDownloadPdf={handleDownloadPdf} />

      <main>
        {/* Split-Screen Editorial Hero */}
        <section className="border-b border-[#E5DFD5] bg-[#FAF8F5] py-12 lg:py-16">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              {/* Left Column */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">
                    4 Dedicated Collections · Copyright-Free Wedding Cinema System
                  </p>
                  <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#181615] sm:text-5xl">
                    50 Cinematic AI Wedding Video Prompts &amp; PDF Manual
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5A544E]">
                    Short, crisp 15–25s prompts organized into 4 sections (20 Signature, 10 Muslim, 10 Royal, 10 NRI)—every style includes Bride &amp; Groom photo frames, Date Reveal animations, Wedding Festivals carousels, and 2.5s high-contrast text holds.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#124E3F] px-5 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#0D3A2F] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Download className="h-4 w-4" />
                      Download 50-Prompt PDF Manual
                    </button>

                    <a
                      href="#vault"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#DCD4C8] bg-white px-5 py-3 text-sm font-semibold text-[#181615] transition-colors hover:border-[#124E3F] whitespace-nowrap shrink-0"
                    >
                      Explore 4 Sections
                      <ArrowDown className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="mt-10 border-t border-[#E5DFD5] pt-5 text-xs text-[#68625C]">
                  Ready for Superprofile · Gumroad · Payhip · Ownstreet · PromptBase · Ko-fi
                </div>
              </div>

              {/* Right Column: Live Prompt-Generated Cinema Output Preview */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#DCD4C8] bg-white p-6 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-[#68625C]">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-xs"
                        style={{ backgroundColor: featuredPrompt.accentHex }}
                        aria-hidden="true"
                      />
                      <span className="font-mono font-semibold text-[#181615] tabular-nums">
                        {featuredPrompt.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{featuredPrompt.styleTag}</span>
                    </div>

                    <span className="text-[11px] font-medium text-[#124E3F] whitespace-nowrap shrink-0">
                      Showcase &amp; Live Demo
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-2xl font-semibold text-[#181615]">
                    {featuredPrompt.title}
                  </h2>
                  <p className="mb-4 text-xs text-[#5A544E]">{featuredPrompt.subtitle}</p>

                  <PromptVideoPreview
                    prompt={featuredPrompt}
                    customerData={customerData}
                    compact
                    defaultMode="showcase"
                  />
                </div>

                <div className="mt-5 space-y-3 border-t border-[#F0EAE0] pt-4">
                  <div className="flex items-center justify-between gap-1 rounded-lg bg-[#EFEAE2] p-1">
                    {[
                      { label: 'Sig 01', idx: 0, active: heroSlideIndex < 20 },
                      { label: 'Muslim M01', idx: 20, active: heroSlideIndex >= 20 && heroSlideIndex < 30 },
                      { label: 'Royal R01', idx: 30, active: heroSlideIndex >= 30 && heroSlideIndex < 40 },
                      { label: 'NRI N01', idx: 40, active: heroSlideIndex >= 40 },
                    ].map((tab) => (
                      <button
                        key={tab.label}
                        type="button"
                        onClick={() => setHeroSlideIndex(tab.idx)}
                        className={`flex-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          tab.active
                            ? 'bg-white text-[#124E3F] shadow-xs'
                            : 'text-[#5A544E] hover:text-[#181615]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setHeroSlideIndex(
                            (i) => (i - 1 + WEDDING_PROMPTS.length) % WEDDING_PROMPTS.length
                          )
                        }
                        className="rounded-md border border-[#DCD4C8] px-2.5 py-1.5 text-xs font-medium text-[#181615] hover:border-[#124E3F] cursor-pointer"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => setHeroSlideIndex((i) => (i + 1) % WEDDING_PROMPTS.length)}
                        className="rounded-md border border-[#DCD4C8] px-2.5 py-1.5 text-xs font-medium text-[#181615] hover:border-[#124E3F] cursor-pointer"
                      >
                        Next ({heroSlideIndex + 1}/{WEDDING_PROMPTS.length})
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyFeatured}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#181615] px-3.5 py-1.5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#2F2B28] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {heroCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {heroCopied ? 'Copied' : 'Copy Style'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Metric Strip Below Hero Split */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E5DFD5] pt-8 md:grid-cols-4">
              <div>
                <p className="font-serif text-3xl font-semibold text-[#181615] tabular-nums">20</p>
                <p className="mt-1 text-xs text-[#5A544E]">Signature Upgraded Video Styles</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-[#181615] tabular-nums">10</p>
                <p className="mt-1 text-xs text-[#5A544E]">Muslim Nikah &amp; Walima Invites</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-[#181615] tabular-nums">10</p>
                <p className="mt-1 text-xs text-[#5A544E]">Royal Heritage &amp; Palace Looks</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-[#181615] tabular-nums">10</p>
                <p className="mt-1 text-xs text-[#5A544E]">NRI &amp; International Destinations</p>
              </div>
            </div>
          </div>
        </section>

        <CustomizerPanel data={customerData} onChange={setCustomerData} />
        <PromptVault customerData={customerData} />
        <ManualSection
          customerData={customerData}
          onDownloadPdf={handleDownloadPdf}
          onDownloadTemplatePdf={handleDownloadTemplatePdf}
        />
        <MarketplaceKit
          customerData={customerData}
          onDownloadTemplatePdf={handleDownloadTemplatePdf}
        />
      </main>

      <footer className="border-t border-[#E5DFD5] bg-white py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 text-xs text-[#68625C] sm:flex-row sm:items-center">
          <p className="font-serif text-base font-semibold text-[#181615]">Noor &amp; Crown</p>
          <p>
            50 Copyright-Free AI Wedding Video Prompts · 4 Dedicated Collections · Commercial Resell Kit
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
