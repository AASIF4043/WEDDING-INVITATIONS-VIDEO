import { SellPackFilter } from './pdfManualGenerator';

export type AssetFormat = 'cover-16x9' | 'thumb-1x1';
export type PriceCurrency = 'INR' | 'USD' | 'BOTH';

interface PackVisualSpec {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subline: string;
  bgStart: string;
  bgEnd: string;
  accent: string;
  priceInr: string;
  priceUsd: string;
  crest: 'crown' | 'muslim' | 'royal' | 'nri' | 'rose';
  sampleScreens: [string, string, string];
}

export const SELL_PACK_SPECS: Record<SellPackFilter, PackVisualSpec> = {
  all: {
    badge: 'COMPLETE 50-PROMPT MASTER VAULT',
    titleLine1: '50 Luxury Wedding',
    titleLine2: 'AI Video Prompts',
    subline: '20 Signature · 10 Muslim · 10 Royal · 10 NRI · PDF Manual + Commercial Rights',
    bgStart: '#124E3F',
    bgEnd: '#061B15',
    accent: '#E8CE96',
    priceInr: '₹999',
    priceUsd: '$39',
    crest: 'crown',
    sampleScreens: ['Nikah Nama', 'Royal Palace', 'Lake Como'],
  },
  signature: {
    badge: 'SECTION 01 · 20 UPGRADED STYLES',
    titleLine1: '20 Signature',
    titleLine2: 'Wedding Video Prompts',
    subline: '22s Cinema · Date Reveal · Festivals Carousel · Couple Photos + PDF Guide',
    bgStart: '#4D1827',
    bgEnd: '#19060C',
    accent: '#F2C8D0',
    priceInr: '₹499',
    priceUsd: '$19',
    crest: 'rose',
    sampleScreens: ['Rose Gates', 'Date Bloom', 'Festivities'],
  },
  muslim: {
    badge: 'SECTION 02 · NIKAH & WALIMA PACK',
    titleLine1: '10 Muslim Wedding',
    titleLine2: 'AI Video Prompts',
    subline: 'Nikah Nama · Dawat-e-Walima · Rasm-e-Heena · Zardozi · Commercial License',
    bgStart: '#0D433C',
    bgEnd: '#041815',
    accent: '#E8CE96',
    priceInr: '₹299',
    priceUsd: '$12',
    crest: 'muslim',
    sampleScreens: ['Bismillah', 'Nikah Date', 'Walima Card'],
  },
  royal: {
    badge: 'SECTION 03 · HERITAGE PALACE PACK',
    titleLine1: '10 Royal Palace',
    titleLine2: 'AI Video Prompts',
    subline: 'Udaipur Lake · Sheesh Mahal · Mehrangarh · Kundan · 22s Hold-to-Read',
    bgStart: '#5C1F14',
    bgEnd: '#1E0804',
    accent: '#F5C469',
    priceInr: '₹299',
    priceUsd: '$12',
    crest: 'royal',
    sampleScreens: ['Royal Seal', 'Palace Date', 'Baraat Card'],
  },
  nri: {
    badge: 'SECTION 04 · GLOBAL LUXURY PACK',
    titleLine1: '10 NRI Destination',
    titleLine2: 'AI Video Prompts',
    subline: 'Lake Como · Amalfi · Swiss Alps · Santorini · Paris · Dubai · Maldives',
    bgStart: '#143B4D',
    bgEnd: '#06151C',
    accent: '#E8CE96',
    priceInr: '₹349',
    priceUsd: '$15',
    crest: 'nri',
    sampleScreens: ['Lake Como', 'Sunset Vow', 'Our Story'],
  },
};

function drawArchCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  tiltRad: number,
  label: string,
  accent: string,
  bgFill: string
) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(tiltRad);

  // Drop shadow
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 12;

  const left = -w / 2;
  const top = -h / 2;
  const radius = w * 0.48;

  ctx.beginPath();
  ctx.moveTo(left, top + h);
  ctx.lineTo(left, top + radius);
  ctx.arc(0, top + radius, w / 2, Math.PI, 0, false);
  ctx.lineTo(left + w, top + h);
  ctx.closePath();

  ctx.fillStyle = bgFill;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = accent;
  ctx.stroke();

  // Inner ring motif
  ctx.beginPath();
  ctx.arc(0, -h * 0.14, w * 0.24, 0, Math.PI * 2);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Inner text
  ctx.fillStyle = '#FAF8F5';
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(w * 0.13)}px Georgia, serif`;
  ctx.fillText(label, 0, h * 0.15);

  ctx.fillStyle = accent;
  ctx.font = `600 ${Math.round(w * 0.08)}px sans-serif`;
  ctx.fillText('22s · 8K', 0, h * 0.3);

  ctx.restore();
}

export function renderMarketplaceAssetDataUrl(
  pack: SellPackFilter,
  format: AssetFormat,
  currency: PriceCurrency = 'BOTH',
  storeName = 'NOOR & CROWN'
): string {
  const spec = SELL_PACK_SPECS[pack];
  const width = format === 'cover-16x9' ? 1280 : 1080;
  const height = format === 'cover-16x9' ? 720 : 1080;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Rich Radial + Linear Luxury Backdrop
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, spec.bgStart);
  bg.addColorStop(1, spec.bgEnd);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(
    width * 0.72,
    height * 0.42,
    30,
    width * 0.72,
    height * 0.42,
    width * 0.55
  );
  glow.addColorStop(0, 'rgba(232, 206, 150, 0.24)');
  glow.addColorStop(1, 'rgba(232, 206, 150, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Decorative Gold Hairline Frame
  ctx.strokeStyle = 'rgba(232, 206, 150, 0.42)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, width - 48, height - 48);
  ctx.strokeStyle = 'rgba(232, 206, 150, 0.16)';
  ctx.lineWidth = 1;
  ctx.strokeRect(34, 34, width - 68, height - 68);

  // Ambient Bokeh Sparkles
  for (let i = 0; i < 36; i++) {
    const sx = ((i * 197) % (width - 80)) + 40;
    const sy = ((i * 313) % (height - 80)) + 40;
    const sr = (i % 3) + 1.5;
    ctx.fillStyle = `rgba(232, 206, 150, ${0.15 + (i % 4) * 0.1})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  const priceTag =
    currency === 'INR'
      ? spec.priceInr
      : currency === 'USD'
        ? spec.priceUsd
        : `${spec.priceInr} / ${spec.priceUsd}`;

  if (format === 'cover-16x9') {
    // 3 Mockup Phone Arches on Right
    drawArchCard(ctx, 790, 210, 175, 310, -0.1, spec.sampleScreens[0], spec.accent, '#100D0B');
    drawArchCard(ctx, 1020, 215, 175, 310, 0.1, spec.sampleScreens[2], spec.accent, '#100D0B');
    drawArchCard(ctx, 900, 165, 195, 350, 0, spec.sampleScreens[1], spec.accent, '#181412');

    // Left Editorial Typography
    ctx.fillStyle = spec.accent;
    ctx.font = '700 18px sans-serif';
    ctx.fillText(`${storeName.toUpperCase()} · ${spec.badge}`, 72, 130);

    ctx.fillStyle = '#FAF8F5';
    ctx.font = '700 68px Georgia, serif';
    ctx.fillText(spec.titleLine1, 72, 228);
    ctx.fillText(spec.titleLine2, 72, 308);

    ctx.fillStyle = 'rgba(250, 248, 245, 0.85)';
    ctx.font = '400 22px sans-serif';
    ctx.fillText(spec.subline, 72, 372, 660);

    // Price Badge
    ctx.fillStyle = spec.accent;
    ctx.beginPath();
    ctx.roundRect(72, 430, 290, 68, 12);
    ctx.fill();
    ctx.fillStyle = '#181615';
    ctx.font = '700 32px sans-serif';
    ctx.fillText(priceTag, 102, 475);

    ctx.fillStyle = 'rgba(250, 248, 245, 0.9)';
    ctx.font = '600 20px sans-serif';
    ctx.fillText('Veo 3 · Seedance · Kling · Sora · PDF Manual', 72, 575);
    ctx.fillStyle = spec.accent;
    ctx.font = '600 18px sans-serif';
    ctx.fillText('100% Copyright-Free + Commercial Client License Included', 72, 612);
  } else {
    // 1080x1080 Square Thumbnail
    ctx.textAlign = 'center';
    ctx.fillStyle = spec.accent;
    ctx.font = '700 22px sans-serif';
    ctx.fillText(spec.badge, width / 2, 118);

    ctx.fillStyle = '#FAF8F5';
    ctx.font = '700 64px Georgia, serif';
    ctx.fillText(spec.titleLine1, width / 2, 210);
    ctx.fillText(spec.titleLine2, width / 2, 286);

    // 3 Centered Arched Cards
    drawArchCard(ctx, 185, 420, 220, 385, -0.09, spec.sampleScreens[0], spec.accent, '#100D0B');
    drawArchCard(ctx, 675, 420, 220, 385, 0.09, spec.sampleScreens[2], spec.accent, '#100D0B');
    drawArchCard(ctx, 415, 365, 250, 440, 0, spec.sampleScreens[1], spec.accent, '#181412');

    // Bottom Offer Bar
    ctx.fillStyle = spec.accent;
    ctx.beginPath();
    ctx.roundRect(140, 865, 800, 96, 16);
    ctx.fill();

    ctx.fillStyle = '#181615';
    ctx.font = '700 34px sans-serif';
    ctx.fillText(`${priceTag} · Ready PDF + Video Prompts`, width / 2, 926);

    ctx.fillStyle = 'rgba(250, 248, 245, 0.85)';
    ctx.font = '600 20px sans-serif';
    ctx.fillText('VEO 3 · SEEDANCE · KLING · COMMERCIAL LICENSE', width / 2, 1010);
  }

  return canvas.toDataURL('image/png');
}

export function downloadMarketplaceAssetPng(
  pack: SellPackFilter,
  format: AssetFormat,
  currency: PriceCurrency = 'BOTH',
  storeName = 'NOOR & CROWN'
): void {
  const dataUrl = renderMarketplaceAssetDataUrl(pack, format, currency, storeName);
  if (!dataUrl) return;

  const link = document.createElement('a');
  const formatSlug = format === 'cover-16x9' ? 'Cover_1280x720' : 'Thumbnail_1080x1080';
  link.href = dataUrl;
  link.download = `Noor_Crown_${pack}_${formatSlug}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
