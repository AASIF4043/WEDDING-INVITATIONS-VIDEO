import React, { useMemo, useState } from 'react';
import { Award, Check, Copy, Download, FileText, Image as ImageIcon, Package } from 'lucide-react';
import { PLATFORM_PLAYBOOKS, SELLER_BONUS_ASSETS } from '../data/marketplacePlaybook';
import { MARKETPLACE_COPY } from '../data/prompts';
import { SELLER_AUDIT_AND_PLAN } from '../data/showcaseMapping';
import { CustomerData } from '../types';
import { downloadAllPromptsJson, downloadAllPromptsTxt } from '../utils/bundleExporter';
import {
  downloadMarketplaceAssetPng,
  PriceCurrency,
  renderMarketplaceAssetDataUrl,
  SELL_PACK_SPECS,
} from '../utils/marketplaceAssetGenerator';
import {
  generateCommercialLicensePdf,
  generatePdfManual,
  SellPackFilter,
} from '../utils/pdfManualGenerator';

interface MarketplaceKitProps {
  customerData: CustomerData;
  onDownloadTemplatePdf: () => void;
}

const SELL_PACKS: { id: SellPackFilter; title: string; count: string; suggestedPrice: string }[] = [
  { id: 'all', title: 'All 50 Master Vault', count: '50 Prompts', suggestedPrice: '₹999 / $39' },
  { id: 'signature', title: '20 Signature Upgraded', count: '20 Prompts', suggestedPrice: '₹499 / $19' },
  { id: 'muslim', title: '10 Muslim Nikah & Walima', count: '10 Prompts', suggestedPrice: '₹299 / $12' },
  { id: 'royal', title: '10 Royal Heritage Palace', count: '10 Prompts', suggestedPrice: '₹299 / $12' },
  { id: 'nri', title: '10 NRI Destination Luxury', count: '10 Prompts', suggestedPrice: '₹349 / $15' },
];

export const MarketplaceKit: React.FC<MarketplaceKitProps> = ({
  customerData,
  onDownloadTemplatePdf,
}) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [selectedAssetPack, setSelectedAssetPack] = useState<SellPackFilter>('all');
  const [currencyMode, setCurrencyMode] = useState<PriceCurrency>('BOTH');
  const [storeBrand, setStoreBrand] = useState('NOOR & CROWN');

  const templateData: CustomerData = useMemo(
    () => ({ ...customerData, templateMode: 'placeholders' }),
    [customerData]
  );

  const coverPreviewUrl = useMemo(
    () => renderMarketplaceAssetDataUrl(selectedAssetPack, 'cover-16x9', currencyMode, storeBrand),
    [selectedAssetPack, currencyMode, storeBrand]
  );

  const thumbPreviewUrl = useMemo(
    () => renderMarketplaceAssetDataUrl(selectedAssetPack, 'thumb-1x1', currencyMode, storeBrand),
    [selectedAssetPack, currencyMode, storeBrand]
  );

  const copyText = async (key: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField((prev) => (prev === key ? null : prev)), 1800);
  };

  return (
    <section id="marketplace" className="border-t border-[#E5DFD5] bg-[#FAF8F5] py-14">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">
              5 Ready Sell-Packs · Covers &amp; Thumbnails · Platform Pricing &amp; Launch Kit
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#181615]">
              Ready to Sell on Global Marketplaces
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A544E]">
              Download all 5 individual PDF &amp; TXT product packs, generate 1280×720 covers &amp; 1080×1080 thumbnails, and follow the platform-by-platform pricing &amp; launch strategy for Superprofile, Gumroad, Payhip, Ownstreet, PromptBase, and Ko-fi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onDownloadTemplatePdf}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#124E3F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D3A2F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              All 50 Master PDF
            </button>
            <button
              type="button"
              onClick={() => generateCommercialLicensePdf(storeBrand || 'Noor & Crown Studio')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD4C8] bg-white px-4 py-2 text-xs font-semibold text-[#181615] hover:border-[#124E3F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Award className="h-3.5 w-3.5 text-[#B68B3C]" />
              Commercial License PDF
            </button>
            <button
              type="button"
              onClick={() => downloadAllPromptsJson(templateData)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD4C8] bg-white px-4 py-2 text-xs font-semibold text-[#181615] hover:border-[#124E3F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Package className="h-3.5 w-3.5" />
              Export All JSON
            </button>
          </div>
        </div>

        {/* 1. FIVE READY-TO-SELL PDF & TXT PRODUCT PACKS */}
        <div className="mt-10 rounded-xl border border-[#E5DFD5] bg-white p-6">
          <div className="flex flex-col gap-2 border-b border-[#F0EAE0] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">
                Step 1 · Download Digital Products
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#181615]">
                5 Ready-to-Sell PDF &amp; TXT Product Packs ([PLACEHOLDER] Format)
              </h3>
            </div>
            <span className="font-mono text-xs text-[#68625C]">
              Ready to upload directly to store listings
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SELL_PACKS.map((pack) => (
              <div
                key={pack.id}
                className="flex flex-col justify-between rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#68625C]">
                    <span>{pack.count}</span>
                    <span className="font-semibold text-[#124E3F]">{pack.suggestedPrice}</span>
                  </div>
                  <h4 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-[#181615]">
                    {pack.title}
                  </h4>
                </div>

                <div className="mt-4 space-y-2">
                  <button
                    type="button"
                    onClick={() => generatePdfManual(templateData, true, pack.id)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#124E3F] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0D3A2F] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadAllPromptsTxt(templateData, pack.id)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#DCD4C8] bg-white px-3 py-2 text-xs font-medium text-[#181615] transition-colors hover:border-[#124E3F] cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Download .TXT
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. COVER IMAGE (1280x720) & THUMBNAIL (1080x1080) STUDIO */}
        <div className="mt-8 rounded-xl border border-[#E5DFD5] bg-white p-6">
          <div className="flex flex-col gap-4 border-b border-[#F0EAE0] pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">
                Step 2 · Storefront Graphics Studio
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#181615]">
                Cover Image (1280×720) &amp; Square Thumbnail (1080×1080) Generator
              </h3>
              <p className="mt-1 text-xs text-[#5A544E]">
                Select any of your 5 packs, set your store name &amp; currency badge, and export crisp high-resolution PNG graphics ready for Superprofile, Gumroad, Payhip, Ownstreet, PromptBase &amp; Ko-fi.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={storeBrand}
                onChange={(e) => setStoreBrand(e.target.value)}
                placeholder="Your Store Brand Name"
                className="w-44 rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-3 py-1.5 text-xs font-medium text-[#181615] focus:border-[#124E3F] focus:bg-white focus:outline-none"
              />

              <div className="flex items-center gap-1 rounded-lg bg-[#EFEAE2] p-1">
                {(['BOTH', 'INR', 'USD'] as PriceCurrency[]).map((cur) => (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => setCurrencyMode(cur)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      currencyMode === cur
                        ? 'bg-white text-[#181615] shadow-xs'
                        : 'text-[#5A544E] hover:text-[#181615]'
                    }`}
                  >
                    {cur === 'BOTH' ? '₹ + $' : cur === 'INR' ? '₹ INR' : '$ USD'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Pack Selector Tabs */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {SELL_PACKS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedAssetPack(p.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedAssetPack === p.id
                    ? 'border-[#124E3F] bg-[#124E3F] text-white'
                    : 'border-[#DCD4C8] bg-[#FAF8F5] text-[#35302C] hover:border-[#124E3F]'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          {/* Live Previews + PNG Download Buttons */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#181615]">
                  Marketplace Cover Banner (1280×720 · Gumroad / Superprofile / Payhip / Ko-fi)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    downloadMarketplaceAssetPng(
                      selectedAssetPack,
                      'cover-16x9',
                      currencyMode,
                      storeBrand || 'NOOR & CROWN'
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#181615] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2F2B28] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Download Cover PNG
                </button>
              </div>
              {coverPreviewUrl && (
                <img
                  src={coverPreviewUrl}
                  alt={`${SELL_PACK_SPECS[selectedAssetPack].titleLine1} Cover`}
                  className="w-full rounded-xl border border-[#DCD4C8] shadow-sm"
                />
              )}
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#181615]">
                  Square Thumbnail (1080×1080 · PromptBase / Ownstreet / Etsy)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    downloadMarketplaceAssetPng(
                      selectedAssetPack,
                      'thumb-1x1',
                      currencyMode,
                      storeBrand || 'NOOR & CROWN'
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#124E3F] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0D3A2F] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Download Thumbnail PNG
                </button>
              </div>
              {thumbPreviewUrl && (
                <img
                  src={thumbPreviewUrl}
                  alt={`${SELL_PACK_SPECS[selectedAssetPack].titleLine1} Thumbnail`}
                  className="mx-auto max-h-[320px] w-auto rounded-xl border border-[#DCD4C8] shadow-sm"
                />
              )}
            </div>
          </div>
        </div>

        {/* 3. PLATFORM-BY-PLATFORM PRICING, COVER SPECS & STRATEGY */}
        <div className="mt-10">
          <div className="mb-5">
            <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">
              Step 3 · Platform-by-Platform Revenue Guide
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#181615]">
              Exact Pricing, Cover Specs &amp; Growth Tips for Every Marketplace
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_PLAYBOOKS.map((plat) => (
              <div
                key={plat.id}
                className="flex flex-col justify-between rounded-xl border border-[#E5DFD5] bg-white p-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 border-b border-[#F0EAE0] pb-2.5">
                    <h4 className="font-serif text-xl font-semibold text-[#181615]">
                      {plat.name}
                    </h4>
                    <span className="font-mono text-[11px] text-[#68625C]">{plat.region}</span>
                  </div>

                  <p className="mt-3 text-xs font-semibold text-[#124E3F]">
                    Pricing: {plat.pricingLadder}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#68625C]">
                    Image Size: {plat.coverSpec}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#35302C]">
                    {plat.funnelStrategy}
                  </p>
                </div>

                <p className="mt-4 border-t border-[#F0EAE0] pt-3 text-[11px] leading-relaxed text-[#5A544E]">
                  <strong className="text-[#181615]">Pro Tip:</strong> {plat.proTip}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. LISTING COPY + BONUS CREATOR CLOSING KIT */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-xl border border-[#E5DFD5] bg-white p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[#181615]">Marketplace Product Title</h3>
                <button
                  type="button"
                  onClick={() => copyText('title', MARKETPLACE_COPY.productTitle)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#124E3F] hover:underline cursor-pointer"
                >
                  {copiedField === 'title' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedField === 'title' ? 'Copied' : 'Copy Title'}
                </button>
              </div>
              <p className="mt-2 rounded-lg bg-[#FAF8F5] p-3 text-sm font-medium text-[#181615]">
                {MARKETPLACE_COPY.productTitle}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[#181615]">High-Converting Store Description</h3>
                <button
                  type="button"
                  onClick={() => copyText('desc', MARKETPLACE_COPY.salesDescription)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#124E3F] hover:underline cursor-pointer"
                >
                  {copiedField === 'desc' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedField === 'desc' ? 'Copied' : 'Copy Description'}
                </button>
              </div>
              <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-[#FAF8F5] p-4 font-sans text-xs leading-relaxed text-[#35302C]">
                {MARKETPLACE_COPY.salesDescription}
              </pre>

              <div className="mt-5 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[#181615]">Marketplace Search &amp; SEO Tags</h3>
                <button
                  type="button"
                  onClick={() => copyText('seo', SELLER_BONUS_ASSETS.seoTags)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#124E3F] hover:underline cursor-pointer"
                >
                  {copiedField === 'seo' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedField === 'seo' ? 'Copied' : 'Copy Tags'}
                </button>
              </div>
              <p className="mt-2 rounded-lg bg-[#FAF8F5] p-3 font-mono text-[11px] text-[#35302C]">
                {SELLER_BONUS_ASSETS.seoTags}
              </p>
            </div>
          </div>

          {/* Bonus Seller Closing Kit */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-[#E5DFD5] bg-white p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[#181615]">
                  Bonus: Post-Purchase Auto-Delivery Message
                </h3>
                <button
                  type="button"
                  onClick={() => copyText('delivery', SELLER_BONUS_ASSETS.autoDeliveryMessage)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#124E3F] hover:underline cursor-pointer"
                >
                  {copiedField === 'delivery' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedField === 'delivery' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-[#FAF8F5] p-3.5 font-sans text-[11px] leading-relaxed text-[#35302C]">
                {SELLER_BONUS_ASSETS.autoDeliveryMessage}
              </pre>
            </div>

            <div className="rounded-xl border border-[#E5DFD5] bg-white p-6">
              <h3 className="text-sm font-semibold text-[#181615]">
                Bonus: Quick WhatsApp / DM Objection Replies
              </h3>
              <div className="mt-3 space-y-3">
                {SELLER_BONUS_ASSETS.objectionReplies.map((obj, idx) => (
                  <div key={idx} className="rounded-lg bg-[#FAF8F5] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#181615]">{obj.question}</p>
                      <button
                        type="button"
                        onClick={() => copyText(`obj-${idx}`, obj.reply)}
                        className="text-[11px] font-semibold text-[#124E3F] hover:underline cursor-pointer shrink-0"
                      >
                        {copiedField === `obj-${idx}` ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#5A544E]">{obj.reply}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 5. PRO SELLER AUDIT & 30-DAY LAUNCH STRATEGY + REEL HOOKS */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[#E5DFD5] bg-white p-6">
            <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">Conversion Audit</p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#181615]">
              What Buyers Check Before Paying
            </h3>
            <div className="mt-4 divide-y divide-[#F0EAE0]">
              {SELLER_AUDIT_AND_PLAN.missingGapsFixed.map((item) => (
                <div key={item.gap} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="text-xs font-semibold text-[#181615]">{item.gap}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A544E]">{item.fix}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5DFD5] bg-white p-6">
            <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">Execution Roadmap</p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#181615]">
              30-Day Revenue &amp; Funnel Plan
            </h3>
            <div className="mt-4 divide-y divide-[#F0EAE0]">
              {SELLER_AUDIT_AND_PLAN.launchPlan.map((step) => (
                <div key={step.phase} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="text-xs font-semibold text-[#124E3F]">{step.phase}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A544E]">{step.actions}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#E5DFD5] bg-white p-6">
          <h3 className="font-serif text-2xl font-semibold text-[#181615]">
            Copy-Paste Reels Hooks &amp; B2B Photographer Pitch Scripts
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {SELLER_AUDIT_AND_PLAN.hookScripts.map((script, idx) => (
              <div key={idx} className="flex flex-col justify-between rounded-lg bg-[#FAF8F5] p-4">
                <p className="text-xs leading-relaxed text-[#35302C]">{script}</p>
                <button
                  type="button"
                  onClick={() => copyText(`hook-${idx}`, script)}
                  className="mt-3 inline-flex items-center gap-1 self-start text-xs font-semibold text-[#124E3F] hover:underline cursor-pointer"
                >
                  {copiedField === `hook-${idx}` ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied Script
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Script
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
