import { jsPDF } from 'jspdf';
import { COLLECTION_SECTIONS, MARKETPLACE_COPY, PLACEHOLDER_GUIDE, WEDDING_PROMPTS } from '../data/prompts';
import { PromptCategory, CustomerData } from '../types';
import { buildCrispPromptBundle, resolveDataForPrompt } from './promptFormatter';

export type SellPackFilter = 'all' | PromptCategory;

const PACK_META: Record<
  SellPackFilter,
  { coverTitle: string; subtitle: string; filenameSlug: string; countLabel: string }
> = {
  all: {
    coverTitle: '50-Prompt Master Wedding Vault',
    subtitle: '20 Signature + 10 Muslim + 10 Royal + 10 NRI Destination (22s Hold-to-Read Edition)',
    filenameSlug: 'ALL_50_Master_Vault',
    countLabel: '50 Copyright-Free Prompts',
  },
  signature: {
    coverTitle: '20 Signature Wedding Video Pack',
    subtitle: '20 Hyper-Realistic 8K Upgraded Styles · 22s Story Flow + Hold-to-Read Text',
    filenameSlug: '20_Signature_Pack',
    countLabel: '20 Copyright-Free Prompts',
  },
  muslim: {
    coverTitle: '10 Muslim Nikah & Walima Pack',
    subtitle: 'Nikah Nama, Dawat-e-Walima, Rasm-e-Heena & Zardozi · 22s Hold-to-Read Edition',
    filenameSlug: '10_Muslim_Nikah_Pack',
    countLabel: '10 Copyright-Free Prompts',
  },
  royal: {
    coverTitle: '10 Royal Heritage Palace Pack',
    subtitle: 'Udaipur, Sheesh Mahal, Mehrangarh & Kundan Palace Looks · 22s Hold-to-Read Edition',
    filenameSlug: '10_Royal_Palace_Pack',
    countLabel: '10 Copyright-Free Prompts',
  },
  nri: {
    coverTitle: '10 NRI & Global Luxury Pack',
    subtitle: 'Lake Como, Amalfi, Swiss Alps, Santorini, Paris & Dubai · 22s Hold-to-Read Edition',
    filenameSlug: '10_NRI_Destination_Pack',
    countLabel: '10 Copyright-Free Prompts',
  },
};

export function generatePdfManual(
  data: CustomerData,
  includeAllPrompts = true,
  categoryFilter: SellPackFilter = 'all'
): void {
  const packMeta = PACK_META[categoryFilter];
  const filteredSections = COLLECTION_SECTIONS.filter(
    (s) => categoryFilter === 'all' || s.id === categoryFilter
  );
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const maxWidth = pageWidth - margin * 2;
  let y = 20;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 18) {
      doc.addPage();
      y = 20;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(120, 114, 108);
      doc.text('Noor & Crown — 50-Style Cinematic AI Wedding Video Manual (Copyright-Free)', margin, 11);
      doc.setDrawColor(230, 224, 214);
      doc.line(margin, 13.5, pageWidth - margin, 13.5);
    }
  };

  const addHeading = (text: string, size = 15, color: [number, number, number] = [18, 78, 63]) => {
    ensureSpace(14);
    doc.setFont('times', 'bold');
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, margin, y);
    y += lines.length * (size * 0.45) + 3;
  };

  const addSubheading = (text: string) => {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(35, 32, 30);
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, margin, y);
    y += lines.length * 4.8 + 2;
  };

  const addParagraph = (text: string, size = 9.5, color: [number, number, number] = [55, 50, 46]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, maxWidth);
    for (const line of lines) {
      ensureSpace(5);
      doc.text(line, margin, y);
      y += 4.5;
    }
    y += 2;
  };

  const addCodeBlock = (label: string, content: string) => {
    doc.setFont('courier', 'normal');
    doc.setFontSize(8.2);
    const lines = doc.splitTextToSize(content, maxWidth - 8);
    const blockHeight = lines.length * 3.8 + 10;

    if (blockHeight < 120) {
      ensureSpace(blockHeight + 4);
    } else {
      ensureSpace(22);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(18, 78, 63);
    doc.text(label, margin, y);
    y += 4;

    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(30, 28, 26);

    for (const line of lines) {
      ensureSpace(5);
      doc.setFillColor(248, 245, 240);
      doc.rect(margin, y - 3.2, maxWidth, 4.1, 'F');
      doc.text(line, margin + 3, y);
      y += 3.9;
    }
    y += 3.5;
  };

  // ==========================================
  // COVER / PAGE 1
  // ==========================================
  doc.setFillColor(18, 78, 63);
  doc.rect(0, 0, pageWidth, 48, 'F');

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(250, 248, 245);
  doc.text(packMeta.coverTitle, margin, 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(225, 212, 184);
  doc.text(packMeta.subtitle, margin, 30.5);
  doc.setFontSize(9);
  doc.text(
    `${packMeta.countLabel} | Mode: ${
      data.templateMode === 'placeholders' ? 'Universal Customer [PLACEHOLDER] Pack' : `${data.groomName} & ${data.brideName}`
    }`,
    margin,
    39
  );

  y = 60;

  addHeading('1. Welcome & Copyright-Free Guarantee', 15);
  addParagraph(
    'This manual gives you 50 completely original, hyper-realistic 8K AI wedding invitation and Save-the-Date video prompts organized into 4 dedicated collections: (1) 20 Signature Upgraded Styles, (2) 10 Muslim Wedding Invitation Styles, (3) 10 Royal Heritage Palace Styles, and (4) 10 NRI & International Luxury Destinations.'
  );
  addParagraph(
    '100% Copyright-Free Assurance: None of these prompts use copyrighted brand logos, film clips, trademarked characters, or copyrighted songs. Every prompt specifies original architectural motifs and royalty-free ambient sound cues, making them safe to sell commercially on Gumroad, Superprofile, Payhip, Ownstreet, PromptBase, Ko-fi, and direct client orders.'
  );

  addHeading('2. Quick-Start Guide for Customers (Simple 4-Step Workflow)', 15);
  addSubheading('Step 1: Customize Your Wedding Details (Customer Data Replacement)');
  addParagraph(
    'Replace the [BRACKETED_PLACEHOLDERS] with your wedding details (or use the Noor & Crown Live Customizer to auto-fill all 50 prompts at once). Keep the quotation marks around names, dates, and venues so Veo and Seedance render crisp lettering.'
  );

  addSubheading('Step 2: Choose Your AI Video Tool & Paste Settings');
  addParagraph(
    '• Google Veo (Veo 2 / Veo 3): Paste the "VEO 3 / SORA MASTER PROMPT". Select 9:16 for WhatsApp/Instagram Reels or 16:9 for YouTube/LED Screens.\n' +
      '• ByteDance Seedance (1.0 / 2.0): Paste the "SEEDANCE MULTI-BEAT TIMELINE" with [00s-03s] to [09s-12s] timestamps. Set Duration to 10s–12s and Motion Mode to Smooth.\n' +
      '• Kling AI / Runway Gen-4 / Sora: Paste the "KLING COMPACT PROMPT" and add the "Negative Prompt" to prevent distorted geometry or garbled text.'
  );

  addSubheading('Step 3: Smooth Transitions & Multi-Clip Stitching');
  addParagraph(
    'For a full 25–35 second luxury wedding invite, generate two 10s clips using the same Style and join them in CapCut, Premiere Pro, or DaVinci Resolve using a 0.6s Cross-Dissolve or Whip-Blur over the natural petal/light sweep moment. Layer a royalty-free instrumental track (Pixabay Audio, Uppbeat, or YouTube Audio Library).'
  );

  addSubheading('Step 4: Text Accuracy Pro-Tip (Zero Spelling Mistakes)');
  addParagraph(
    'If an AI tool ever misspells a long parent name or address: generate the cinematic scene with only [GREETING_TITLE], [GROOM_NAME] & [BRIDE_NAME], and [WEDDING_DATE], then drop crisp gold serif typography cleanly in CapCut or After Effects.'
  );

  addHeading('3. Master Customer Placeholder Dictionary', 15);
  for (const item of PLACEHOLDER_GUIDE) {
    ensureSpace(8);
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(18, 78, 63);
    doc.text(item.token, margin, y);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(35, 32, 30);
    doc.text(item.label, margin + 45, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(95, 90, 84);
    const exLines = doc.splitTextToSize(`e.g. ${item.example}`, maxWidth - 95);
    doc.text(exLines, margin + 95, y);
    y += Math.max(5.5, exLines.length * 4.5);
  }
  y += 4;

  addHeading('4. Marketplace Selling Playbook (Maximize Revenue)', 15);
  addParagraph(
    'Package this 50-Prompt Vault as one flagship bundle OR split it into 4 niche mini-packs (Signature 20, Muslim 10, Royal 10, NRI Destination 10) on Gumroad, Payhip, Superprofile, Ownstreet, PromptBase, and Ko-fi.'
  );
  for (const tier of MARKETPLACE_COPY.suggestedPricing) {
    addParagraph(`• ${tier.platform} (${tier.tier}): ${tier.price} — ${tier.notes}`, 9);
  }
  addParagraph(MARKETPLACE_COPY.licenseText, 8.8, [75, 70, 65]);

  // ==========================================
  // ALL 50 PROMPTS ORGANIZED INTO 4 SECTIONS
  // ==========================================
  if (includeAllPrompts) {
    for (const section of filteredSections) {
      doc.addPage();
      y = 20;
      addHeading(`${section.kicker}: ${section.title}`, 16, [18, 78, 63]);
      addParagraph(section.description, 9.5, [75, 70, 65]);

      const sectionPrompts = WEDDING_PROMPTS.filter((p) => p.category === section.id);
      for (const item of sectionPrompts) {
        const resolvedData = resolveDataForPrompt(item, data);
        const bundle = buildCrispPromptBundle(item, resolvedData);
        ensureSpace(42);
        addHeading(`${item.number}. ${item.title}`, 13, [18, 78, 63]);
        addParagraph(
          `${item.subtitle}\nStyle: ${item.styleTag} | Duration: 22s (Hold 2.5s per card) | Audio: ${item.audioCue}\nSFX Sync: ${item.sfxTimestamps}`,
          8.8,
          [75, 70, 65]
        );

        addCodeBlock('VEO 3 / SORA CRISP MASTER PROMPT (22s):', bundle.veoPrompt);
        addCodeBlock('SEEDANCE 5-BEAT TIMELINE (00s–22s):', bundle.seedanceBeats.join('\n'));
        addCodeBlock(
          'KLING COMPACT & NEGATIVE:',
          `Positive: ${bundle.klingPrompt}\nAvoid: ${bundle.negativePrompt}`
        );
        y += 2;
      }
    }
  }

  const fileSlug =
    data.templateMode === 'placeholders'
      ? packMeta.filenameSlug
      : `${packMeta.filenameSlug}_${data.groomName}_${data.brideName}`.replace(/[^a-zA-Z0-9_-]/g, '_');

  doc.save(`Noor_and_Crown_${fileSlug}.pdf`);
}

export function generateCommercialLicensePdf(storeName = 'Noor & Crown Studio'): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const maxWidth = pageWidth - margin * 2;

  doc.setFillColor(18, 78, 63);
  doc.rect(0, 0, pageWidth, 44, 'F');
  doc.setDrawColor(232, 206, 150);
  doc.setLineWidth(0.8);
  doc.rect(10, 10, pageWidth - 20, 277);

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(250, 248, 245);
  doc.text('COMMERCIAL CLIENT USAGE CERTIFICATE', margin, 23);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(225, 212, 184);
  doc.text(`Issued by ${storeName} · Copyright-Free AI Wedding Video Prompts`, margin, 33);

  let y = 62;
  const addSection = (title: string, body: string) => {
    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(18, 78, 63);
    doc.text(title, margin, y);
    y += 6.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(45, 42, 39);
    const lines = doc.splitTextToSize(body, maxWidth);
    doc.text(lines, margin, y);
    y += lines.length * 5.2 + 8;
  };

  addSection(
    '1. Grant of Commercial Client Rights',
    'The purchaser of this prompt pack is granted a worldwide, non-exclusive, royalty-free Commercial Client License to generate unlimited AI wedding invitation videos (for personal weddings or paid client projects) using Google Veo, ByteDance Seedance, Kling AI, Sora, or Runway.'
  );
  addSection(
    '2. Zero Copyrighted Material Guarantee',
    'All 50 prompt frameworks (20 Signature, 10 Muslim, 10 Royal, 10 NRI) use original architectural motifs, botanical physics, custom lighting descriptions, and royalty-free ambient sound cues. No copyrighted movie clips, brand logos, celebrity likenesses, or copyrighted songs are embedded.'
  );
  addSection(
    '3. What You Can Do',
    '• Create and sell finished custom AI wedding invitation videos to unlimited clients for ₹1,500–₹7,500 ($49–$199) per project.\n• Customize names, dates, venues, dress codes, and event carousels in any AI generator or CapCut/Premiere workflow.\n• Publish generated videos on Instagram Reels, WhatsApp, YouTube, and wedding client galleries.'
  );
  addSection(
    '4. Restrictions',
    'You may not redistribute or re-upload the raw unmodified prompt PDF or TXT pack as a free giveaway. Finished rendered videos may be sold freely to unlimited wedding clients.'
  );

  doc.save('Noor_and_Crown_Commercial_License_Certificate.pdf');
}
