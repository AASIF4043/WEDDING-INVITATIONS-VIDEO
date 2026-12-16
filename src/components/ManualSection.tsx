import React from 'react';
import { BookOpen, Download, FileText } from 'lucide-react';
import { PLACEHOLDER_GUIDE } from '../data/prompts';
import { CustomerData } from '../types';

interface ManualSectionProps {
  customerData: CustomerData;
  onDownloadPdf: () => void;
  onDownloadTemplatePdf: () => void;
}

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Customize Customer Data (30 Seconds)',
    english:
      'Use the Live Customizer above to type the Groom, Bride, Parents, Date, Venue, Dress Code, and Events. Or keep [BRACKETED_TAGS] intact when exporting for marketplace buyers.',
    tip: 'Keep the quotation marks around names & dates inside the prompt—this signals Veo and Seedance to render crisp, clean lettering.',
  },
  {
    step: '02',
    title: 'Pick Your AI Video Tool & Format',
    english:
      'For Google Veo 3 or Sora, select "Google Veo 3" format and enable native ambient audio. For ByteDance Seedance, select "Seedance Beats" to use [00s–12s] scene timestamps. For Kling or Runway, use the Compact + Negative Prompt.',
    tip: 'Use 9:16 for WhatsApp & Instagram Reels wedding invites, and 16:9 for YouTube Save-the-Dates or LED reception hall walls.',
  },
  {
    step: '03',
    title: 'Stitch Multi-Clip Transitions Like a Studio',
    english:
      'Generate Clip 1 (Opening Door/Box Reveal + Couple Names) and Clip 2 (Save-the-Date + Events Cards) in the same style. Join them in CapCut or Premiere Pro with a 0.6s Cross-Dissolve or Whip-Blur over the petal or light-sweep frame.',
    tip: 'Add royalty-free oud, sitar, or string instrumentals from Pixabay Audio or Uppbeat—zero copyright claims on Instagram or YouTube.',
  },
  {
    step: '04',
    title: 'Zero-Typo Guarantee for Long Names',
    english:
      'If an AI video engine ever misspells a long parent name or address, generate the lush 8K cinematic background with only the Couple Names, then drop crisp serif titles (Cormorant Garamond / Cinzel) cleanly in CapCut.',
    tip: 'Every prompt in this vault is 100% original architecture and natural physics—never copied from copyrighted film templates.',
  },
];

export const ManualSection: React.FC<ManualSectionProps> = ({
  customerData,
  onDownloadPdf,
  onDownloadTemplatePdf,
}) => {
  return (
    <section id="manual" className="border-t border-[#E5DFD5] bg-white py-14">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#B68B3C]">
              User-Friendly Customer Guide &amp; PDF Manual
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#181615]">
              Step-by-Step Production Manual
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A544E]">
              Built so both you and your buyers can generate studio-grade wedding videos effortlessly. Download the complete illustrated multi-page PDF manual to bundle directly with your digital products.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-2 rounded-lg bg-[#124E3F] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0D3A2F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              {customerData.templateMode === 'placeholders'
                ? 'Download PDF Manual ([TAGS])'
                : `Download PDF (${customerData.groomName} & ${customerData.brideName})`}
            </button>

            <button
              type="button"
              onClick={onDownloadTemplatePdf}
              className="inline-flex items-center gap-2 rounded-lg border border-[#DCD4C8] bg-[#FAF8F5] px-4 py-2.5 text-xs font-semibold text-[#181615] transition-colors hover:border-[#124E3F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              Download Customer [TAG] PDF
            </button>
          </div>
        </div>

        {/* 4-Step Guide Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] p-6"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-semibold text-[#124E3F] tabular-nums">
                  {item.step}.
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#181615]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#35302C]">{item.english}</p>
              <p className="mt-3 border-t border-[#E5DFD5] pt-3 text-xs leading-relaxed text-[#68625C]">
                <strong className="text-[#181615]">Pro Tip:</strong> {item.tip}
              </p>
            </div>
          ))}
        </div>

        {/* Master Placeholder Reference Table */}
        <div className="mt-12 overflow-hidden rounded-xl border border-[#E5DFD5] bg-white">
          <div className="flex items-center justify-between border-b border-[#E5DFD5] bg-[#FAF8F5] px-6 py-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#124E3F]" />
              <h3 className="text-sm font-semibold text-[#181615]">
                Customer Placeholder Dictionary (Included in PDF Manual)
              </h3>
            </div>
            <span className="text-xs font-mono text-[#68625C] tabular-nums">11 Variables</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5DFD5] text-xs font-semibold text-[#68625C]">
                  <th className="px-6 py-3">Placeholder Token</th>
                  <th className="px-6 py-3">What Customer Enters</th>
                  <th className="px-6 py-3">Example Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE0]">
                {PLACEHOLDER_GUIDE.map((row) => (
                  <tr key={row.token} className="hover:bg-[#FAF8F5]/70">
                    <td className="px-6 py-3 font-mono text-xs font-medium text-[#124E3F] whitespace-nowrap">
                      {row.token}
                    </td>
                    <td className="px-6 py-3 text-xs font-medium text-[#181615]">{row.label}</td>
                    <td className="px-6 py-3 text-xs text-[#5A544E]">{row.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
