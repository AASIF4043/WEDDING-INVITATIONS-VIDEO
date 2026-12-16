import { COLLECTION_SECTIONS, MARKETPLACE_COPY, PLACEHOLDER_GUIDE, WEDDING_PROMPTS } from '../data/prompts';
import { CustomerData } from '../types';
import { formatPromptForTool } from './promptFormatter';

function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadAllPromptsTxt(
  data: CustomerData,
  categoryFilter: 'all' | 'signature' | 'muslim' | 'royal' | 'nri' = 'all'
): void {
  const sectionsToExport = COLLECTION_SECTIONS.filter(
    (s) => categoryFilter === 'all' || s.id === categoryFilter
  );
  const totalCount = sectionsToExport.reduce((acc, s) => acc + s.count, 0);

  const header = [
    `NOOR & CROWN — ${totalCount} CINEMATIC AI WEDDING VIDEO PROMPTS (COPYRIGHT-FREE · 22s HOLD EDITION)`,
    `Export Mode: ${data.templateMode === 'placeholders' ? 'Raw Customer [PLACEHOLDER] Template' : `${data.groomName} & ${data.brideName}`}`,
    `Aspect Ratio: ${data.aspectRatio} | Tool Focus: ${data.targetTool.toUpperCase()}`,
    '',
    'PLACEHOLDERS TO CUSTOMIZE:',
    ...PLACEHOLDER_GUIDE.map((p) => `- ${p.token} -> ${p.label} (e.g., ${p.example})`),
    '',
    MARKETPLACE_COPY.licenseText,
    '',
  ].join('\n');

  const sectionsBody = sectionsToExport
    .map((sec) => {
      const prompts = WEDDING_PROMPTS.filter((p) => p.category === sec.id);
      return [
        `####################################################################`,
        `${sec.kicker.toUpperCase()} — ${sec.title.toUpperCase()} (${prompts.length} STYLES)`,
        `${sec.description}`,
        `####################################################################`,
        '',
        ...prompts.map((p) => formatPromptForTool(p, data, 'universal')),
      ].join('\n\n');
    })
    .join('\n\n\n');

  const filenameMap: Record<typeof categoryFilter, string> = {
    all: 'Noor_and_Crown_ALL_50_Wedding_Prompts.txt',
    signature: 'Noor_and_Crown_20_Signature_Prompts.txt',
    muslim: 'Noor_and_Crown_10_Muslim_Prompts.txt',
    royal: 'Noor_and_Crown_10_Royal_Prompts.txt',
    nri: 'Noor_and_Crown_10_NRI_Prompts.txt',
  };

  triggerFileDownload(
    filenameMap[categoryFilter],
    `${header}\n${sectionsBody}`,
    'text/plain;charset=utf-8'
  );
}

export function downloadAllPromptsJson(data: CustomerData): void {
  const payload = {
    packName: MARKETPLACE_COPY.productTitle,
    totalPrompts: WEDDING_PROMPTS.length,
    exportMode: data.templateMode,
    aspectRatio: data.aspectRatio,
    license: MARKETPLACE_COPY.licenseText,
    placeholders: PLACEHOLDER_GUIDE,
    sections: COLLECTION_SECTIONS.map((sec) => ({
      id: sec.id,
      kicker: sec.kicker,
      title: sec.title,
      description: sec.description,
      prompts: WEDDING_PROMPTS.filter((p) => p.category === sec.id).map((p) => ({
        number: p.number,
        title: p.title,
        category: p.category,
        styleTag: p.styleTag,
        palette: p.paletteName,
        cameraAndLens: p.cameraAndLens,
        specialEffects: p.specialEffects,
        transitionStyle: p.transitionStyle,
        audioCue: p.audioCue,
        formattedPrompt: formatPromptForTool(p, data, 'universal'),
        negativePrompt: p.negativePrompt,
      })),
    })),
  };

  triggerFileDownload(
    'Noor_and_Crown_50_Wedding_Prompts_4_Sections.json',
    JSON.stringify(payload, null, 2),
    'application/json;charset=utf-8'
  );
}
