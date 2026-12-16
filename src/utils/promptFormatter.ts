import {
  COLLECTION_SECTIONS,
  DEFAULT_MUSLIM_DATA,
  DEFAULT_NRI_DATA,
  DEFAULT_ROYAL_DATA,
} from '../data/prompts';
import { CustomerData, PromptCategory, TargetTool, WeddingPrompt } from '../types';

const NRI_DESTINATION_VENUES: Record<string, string> = {
  'nri-01': 'Villa Balbianello, Lake Como, Italy',
  'nri-02': 'Belvedere Cliff Terrace, Amalfi Coast, Italy',
  'nri-03': 'Alpine Glass Chalet, St. Moritz, Switzerland',
  'nri-04': 'Caldera Sunset Estate, Santorini, Greece',
  'nri-05': 'Haussmann Palace Salon, Paris, France',
  'nri-06': 'Skyline Oasis Terrace, Dubai, UAE',
  'nri-07': 'Kew Royal Conservatory, London, UK',
  'nri-08': 'Uluwatu Cliffside Altar, Bali, Indonesia',
  'nri-09': 'Val d’Orcia Cypress Estate, Tuscany, Italy',
  'nri-10': 'Private Lagoon Pavilion, Maldives',
};

export function resolveDataForPrompt(prompt: WeddingPrompt, data: CustomerData): CustomerData {
  if (data.templateMode === 'placeholders' || !data.autoMatchBySection) {
    return data;
  }

  if (prompt.category === 'muslim') {
    return {
      ...DEFAULT_MUSLIM_DATA,
      aspectRatio: data.aspectRatio,
      targetTool: data.targetTool,
      layerMode: data.layerMode,
    };
  }

  if (prompt.category === 'royal') {
    return {
      ...DEFAULT_ROYAL_DATA,
      aspectRatio: data.aspectRatio,
      targetTool: data.targetTool,
      layerMode: data.layerMode,
    };
  }

  if (prompt.category === 'nri') {
    return {
      ...DEFAULT_NRI_DATA,
      venueName: NRI_DESTINATION_VENUES[prompt.id] ?? DEFAULT_NRI_DATA.venueName,
      aspectRatio: data.aspectRatio,
      targetTool: data.targetTool,
      layerMode: data.layerMode,
    };
  }

  return data;
}

export function getCategoryLabel(category: PromptCategory): string {
  const found = COLLECTION_SECTIONS.find((s) => s.id === category);
  return found ? found.title : category;
}

export function interpolateText(template: string, data: CustomerData): string {
  if (data.templateMode === 'placeholders') {
    return template.replace(/\[ASPECT_RATIO\]/g, data.aspectRatio);
  }

  const replacements: Record<string, string> = {
    '[GREETING_TITLE]': data.greetingTitle.trim() || '[GREETING_TITLE]',
    '[GROOM_NAME]': data.groomName.trim() || '[GROOM_NAME]',
    '[BRIDE_NAME]': data.brideName.trim() || '[BRIDE_NAME]',
    '[GROOM_PARENTS]': data.groomParents.trim() || '[GROOM_PARENTS]',
    '[BRIDE_PARENTS]': data.brideParents.trim() || '[BRIDE_PARENTS]',
    '[WEDDING_DATE]': data.weddingDate.trim() || '[WEDDING_DATE]',
    '[EVENT_TIME]': data.eventTime.trim() || '[EVENT_TIME]',
    '[VENUE_NAME]': data.venueName.trim() || '[VENUE_NAME]',
    '[EVENTS_TIMELINE]': data.eventsTimeline.trim() || '[EVENTS_TIMELINE]',
    '[DRESS_CODE]': data.dressCode.trim() || '[DRESS_CODE]',
    '[ASPECT_RATIO]': data.aspectRatio,
  };

  let result = template;
  for (const [token, value] of Object.entries(replacements)) {
    result = result.split(token).join(value);
  }
  return result;
}

function getDateRevealMechanism(prompt: WeddingPrompt): string {
  if (prompt.category === 'muslim') {
    return 'glowing brass Fanoos medallion blooms open into a crisp gold-ring date plaque';
  }
  if (prompt.category === 'royal') {
    return 'embossed royal lotus wax seal expands into a sunlit golden-ring date plaque';
  }
  if (prompt.category === 'nri') {
    return 'pearl-and-olive monogram crest unfolds into a clean editorial ring date plaque';
  }
  if (prompt.previewMotif === 'lanterns') {
    return 'warm crystal lantern ring ignites to reveal a glowing gold-ring date plaque';
  }
  return 'blooming floral-and-gold medallion opens smoothly into a crisp ring date plaque';
}

function getCoupleAttireNote(prompt: WeddingPrompt): string {
  if (prompt.category === 'muslim') {
    return 'couple portrait in regal sherwani & embroidered nikah lehenga';
  }
  if (prompt.category === 'royal') {
    return 'couple portrait in heritage bandhgala & royal bridal couture';
  }
  if (prompt.category === 'nri') {
    return 'editorial couple portrait in timeless black-tie & pastel couture';
  }
  return 'soft-focus romantic bride & groom pre-wedding portrait';
}

function stripLastPeriod(text: string): string {
  return text.trim().replace(/\.$/, '');
}

export interface CrispPromptBundle {
  veoPrompt: string;
  seedanceBeats: string[];
  klingPrompt: string;
  negativePrompt: string;
}

export function buildCrispPromptBundle(
  prompt: WeddingPrompt,
  rawData: CustomerData
): CrispPromptBundle {
  const data = resolveDataForPrompt(prompt, rawData);
  const isCleanBg = data.layerMode === 'clean-bg';

  const greeting = interpolateText('[GREETING_TITLE]', data);
  const groom = interpolateText('[GROOM_NAME]', data);
  const bride = interpolateText('[BRIDE_NAME]', data);
  const gParents = interpolateText('[GROOM_PARENTS]', data);
  const bParents = interpolateText('[BRIDE_PARENTS]', data);
  const wDate = interpolateText('[WEDDING_DATE]', data);
  const eTime = interpolateText('[EVENT_TIME]', data);
  const venue = interpolateText('[VENUE_NAME]', data);
  const timeline = interpolateText('[EVENTS_TIMELINE]', data);
  const dress = interpolateText('[DRESS_CODE]', data);

  const hero = stripLastPeriod(prompt.heroMotif);
  const dateAnim = getDateRevealMechanism(prompt);
  const coupleNote = getCoupleAttireNote(prompt);

  const textClarityRule = isCleanBg
    ? 'ZERO-TEXT MODE: Leave a clean dark-tinted center card plaque empty in every scene for crisp CapCut overlay titles.'
    : 'TEXT CLARITY: Bold high-contrast ivory & gold serif lettering inside clean dark-frosted plaques; hold every text screen static 2.5s so guests read clearly.';

  const veoPrompt = isCleanBg
    ? [
        `22s 8K cinema ([ASPECT_RATIO]). ${hero}; ${prompt.paletteName}.`,
        `[00-04s] Doors/curtains part into an empty frosted greeting plaque.`,
        `[04-09s] Archway opens onto soft ${coupleNote} with clear negative space for names.`,
        `[09-14s] ${dateAnim} with empty central ring + subtle petal burst.`,
        `[14-19s] 3D horizontal sliding carousel of 3 empty arched festival cards with color swatches.`,
        `[19-22s] Circular couple photo story slider ("Our Story") + clean finale plaque.`,
        textClarityRule,
      ]
        .join(' ')
        .replace(/\[ASPECT_RATIO\]/g, data.aspectRatio)
    : [
        `22s 8K cinema (${data.aspectRatio}). ${hero}; ${prompt.paletteName}.`,
        `[00-04s] Doors part smoothly; hold crisp title "${greeting}" (2.5s).`,
        `[04-09s] Bride & Groom photo arch (${coupleNote}); clear text "${groom} & ${bride}" + "${gParents} & ${bParents}" (hold 2.5s).`,
        `[09-14s] Date reveal animation: ${dateAnim} reading "${wDate} · ${eTime}" at "${venue}" + countdown (hold 2.5s).`,
        `[14-19s] Wedding festivals 3D carousel sliding 3 arched cards for "${timeline}" with dress-code swatches (hold 2s).`,
        `[19-22s] Circular Bride & Groom photo gallery ("Our Story") dissolving to finale plaque "${groom} & ${bride} · ${dress}" (hold 2.5s).`,
        textClarityRule,
      ].join(' ');

  const seedanceBeats = isCleanBg
    ? [
        `[00s-04s] ${hero} opens cleanly to a blank frosted center plaque (hold 2.5s).`,
        `[04s-09s] Soft ${coupleNote} framed inside arch with clean empty center space for names (hold 2.5s).`,
        `[09s-14s] Date reveal animation: ${dateAnim} with blank interior ring for post text (hold 2.5s).`,
        `[14s-19s] 3D horizontal festival carousel slides 3 blank arched cards with color swatches (hold 2s).`,
        `[19s-22s] Circular couple photo moments slider dissolves into clean finale plaque (hold 2.5s).`,
      ]
    : [
        `[00s-04s] ${hero} parts smoothly; crisp plaque reads "${greeting}" (hold static 2.5s).`,
        `[04s-09s] Bride & Groom photo arch (${coupleNote}); bold clear text "${groom} & ${bride}" & parents (hold 2.5s).`,
        `[09s-14s] Date reveal animation: ${dateAnim} showing "${wDate} · ${eTime}", "${venue}" (hold 2.5s).`,
        `[14s-19s] Wedding festivals 3D carousel glides 3 arched cards for "${timeline}" + color swatches (hold 2s).`,
        `[19s-22s] Circular couple photo story gallery reveals finale "${groom} & ${bride} · ${dress}" (hold 2.5s).`,
      ];

  const klingPrompt = isCleanBg
    ? `22s 8K cinema, ${data.aspectRatio}. ${hero}. Smooth 5-scene flow: opening doors (0-4s), ${coupleNote} arch (4-9s), ${dateAnim} (9-14s), 3D sliding festival card carousel (14-19s), circular couple photo gallery finale (19-22s). NO TEXT inside frame; clean dark frosted plaques held 2.5s per scene.`
    : `22s 8K cinema, ${data.aspectRatio}. ${hero}. Hold each plaque static 2.5s with bold high-contrast ivory/gold serif text: "${greeting}" (0-4s) -> ${coupleNote} "${groom} & ${bride}", "${gParents}", "${bParents}" (4-9s) -> ${dateAnim} "${wDate} · ${eTime}", "${venue}" (9-14s) -> 3D festival card carousel "${timeline}" (14-19s) -> circular couple photo story + "${dress}" (19-22s).`;

  const negativePrompt = isCleanBg
    ? `${prompt.negativePrompt}, any text, letters, numbers, blurry faces, rushed fast cuts, watermark`
    : `${prompt.negativePrompt}, blurry illegible text, overlapping letters, misspelled names, rushed fast cuts, watermark`;

  return {
    veoPrompt,
    seedanceBeats,
    klingPrompt,
    negativePrompt,
  };
}

function buildCapCutOverlaySheet(data: CustomerData, prompt: WeddingPrompt): string {
  const greeting = interpolateText('[GREETING_TITLE]', data);
  const groom = interpolateText('[GROOM_NAME]', data);
  const bride = interpolateText('[BRIDE_NAME]', data);
  const gParents = interpolateText('[GROOM_PARENTS]', data);
  const bParents = interpolateText('[BRIDE_PARENTS]', data);
  const wDate = interpolateText('[WEDDING_DATE]', data);
  const eTime = interpolateText('[EVENT_TIME]', data);
  const venue = interpolateText('[VENUE_NAME]', data);
  const timeline = interpolateText('[EVENTS_TIMELINE]', data);
  const dress = interpolateText('[DRESS_CODE]', data);

  return [
    `CAPCUT / CANVA OVERLAY SHEET (HOLD 2.5s EACH):`,
    `- [00-04s] Opening: "${greeting}"`,
    `- [04-09s] Couple Photo Arch: "${groom} & ${bride}" | "${gParents} & ${bParents}"`,
    `- [09-14s] Date Ring Reveal: "${wDate} · ${eTime}" | "${venue}"`,
    `- [14-19s] Festivals Carousel: "${timeline}"`,
    `- [19-22s] Couple Moments & Finale: "${groom} & ${bride}" | Dress Code: "${dress}"`,
    `- Audio: ${prompt.audioCue}`,
  ].join('\n');
}

export function formatPromptForTool(
  prompt: WeddingPrompt,
  rawData: CustomerData,
  toolOverride?: TargetTool
): string {
  const data = resolveDataForPrompt(prompt, rawData);
  const tool = toolOverride ?? data.targetTool;
  const isCleanBg = data.layerMode === 'clean-bg';
  const bundle = buildCrispPromptBundle(prompt, rawData);
  const sectionName = getCategoryLabel(prompt.category);

  if (tool === 'veo') {
    return [
      `${prompt.number} · ${prompt.title} (${data.aspectRatio} · 22s · VEO 3 / SORA)`,
      ``,
      bundle.veoPrompt,
      ``,
      `AUDIO: ${prompt.audioCue} | SFX: ${prompt.sfxTimestamps}`,
      `AVOID: ${bundle.negativePrompt}`,
      ...(isCleanBg ? ['', buildCapCutOverlaySheet(data, prompt)] : []),
    ].join('\n');
  }

  if (tool === 'seedance') {
    return [
      `${prompt.number} · ${prompt.title} (${data.aspectRatio} · 22s · SEEDANCE)`,
      ``,
      ...bundle.seedanceBeats,
      ``,
      `AUDIO: ${prompt.audioCue}`,
      `AVOID: ${bundle.negativePrompt}`,
      ...(isCleanBg ? ['', buildCapCutOverlaySheet(data, prompt)] : []),
    ].join('\n');
  }

  if (tool === 'kling') {
    return [
      `${prompt.number} · ${prompt.title} (${data.aspectRatio} · 22s · KLING / RUNWAY)`,
      ``,
      bundle.klingPrompt,
      ``,
      `AVOID: ${bundle.negativePrompt}`,
      `SFX: ${prompt.sfxTimestamps}`,
      ...(isCleanBg ? ['', buildCapCutOverlaySheet(data, prompt)] : []),
    ].join('\n');
  }

  // Concise Universal Format (60% shorter & crystal clear)
  return [
    `${prompt.number}: ${prompt.title.toUpperCase()} · ${sectionName} (${data.aspectRatio} · 22s)`,
    ``,
    `MASTER PROMPT (VEO 3 / SORA / KLING):`,
    bundle.veoPrompt,
    ``,
    `TIMELINE BEATS (SEEDANCE 00s–22s):`,
    ...bundle.seedanceBeats,
    ``,
    `AUDIO: ${prompt.audioCue} | SFX: ${prompt.sfxTimestamps}`,
    `AVOID: ${bundle.negativePrompt}`,
    ...(isCleanBg ? ['', buildCapCutOverlaySheet(data, prompt)] : []),
  ].join('\n');
}
