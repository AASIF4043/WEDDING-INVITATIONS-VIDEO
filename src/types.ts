export type PromptCategory = 'signature' | 'muslim' | 'royal' | 'nri';

export type TargetTool = 'universal' | 'veo' | 'seedance' | 'kling';

export type AspectRatio = '9:16' | '16:9';

export type PromptLayerMode = 'all-in-one' | 'clean-bg';

export type PreviewMotif =
  | 'petals'
  | 'lanterns'
  | 'pearls'
  | 'snow'
  | 'sparkles'
  | 'bubbles'
  | 'stars'
  | 'leaves';

export interface CustomerData {
  templateMode: 'custom' | 'placeholders';
  autoMatchBySection: boolean;
  layerMode: PromptLayerMode;
  greetingTitle: string;
  groomName: string;
  brideName: string;
  groomParents: string;
  brideParents: string;
  weddingDate: string;
  eventTime: string;
  venueName: string;
  eventsTimeline: string;
  dressCode: string;
  aspectRatio: AspectRatio;
  targetTool: TargetTool;
}

export interface WeddingPrompt {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: PromptCategory;
  styleTag: string;
  paletteName: string;
  accentHex: string;
  bgGradient: [string, string];
  previewMotif: PreviewMotif;
  showcaseVideoFile?: string;
  showcaseLabel?: string;
  heroMotif: string;
  specialEffects: string;
  transitionStyle: string;
  cameraAndLens: string;
  lightingMood: string;
  audioCue: string;
  sfxTimestamps: string;
  veoPrompt: string;
  seedanceBeats: {
    beat1: string;
    beat2: string;
    beat3: string;
    beat4: string;
  };
  klingPrompt: string;
  negativePrompt: string;
  upgradeHighlight: string;
}
