import { CustomerData, PromptCategory, WeddingPrompt } from '../types';
import { MUSLIM_PROMPTS } from './muslimPrompts';
import { NRI_PROMPTS } from './nriPrompts';
import { ROYAL_PROMPTS } from './royalPrompts';
import { attachShowcaseMetadata } from './showcaseMapping';
import { SIGNATURE_PROMPTS } from './signaturePrompts';

export const WEDDING_PROMPTS: WeddingPrompt[] = attachShowcaseMetadata([
  ...SIGNATURE_PROMPTS,
  ...MUSLIM_PROMPTS,
  ...ROYAL_PROMPTS,
  ...NRI_PROMPTS,
]);

export const COLLECTION_SECTIONS: {
  id: PromptCategory;
  title: string;
  kicker: string;
  description: string;
  count: number;
}[] = [
  {
    id: 'signature',
    kicker: 'Section 01 · Upgraded Cinema Collection',
    title: '20 Signature Upgraded Video Styles',
    description:
      'Inspired by the 20 visual themes and elevated into 100% copyright-free, hyper-realistic 8K cinema with real stone, silk, crystal refraction, and smooth transitions.',
    count: SIGNATURE_PROMPTS.length,
  },
  {
    id: 'muslim',
    kicker: 'Section 02 · Islamic & Nikah Heritage',
    title: '10 Muslim Wedding Invitation Styles',
    description:
      'Dedicated Nikah Nama, Dawat-e-Walima, Rasm-e-Heena, Majlis, and Zardozi couture prompts tailored for diverse Muslim wedding celebrations.',
    count: MUSLIM_PROMPTS.length,
  },
  {
    id: 'royal',
    kicker: 'Section 03 · Palace & Fort Grandeur',
    title: '10 Royal Heritage & Palace Styles',
    description:
      'Grand Indian palace, Sheesh Mahal mirror vault, lake barge, stepwell diya, and Kundan heirloom prompts built for opulent royal weddings.',
    count: ROYAL_PROMPTS.length,
  },
  {
    id: 'nri',
    kicker: 'Section 04 · Global & Destination',
    title: '10 NRI & International Luxury Styles',
    description:
      'Lake Como, Amalfi Coast, Swiss Alps, Santorini, Paris, Dubai, London, Bali, Tuscany, and Maldives prompts crafted for global NRI couples.',
    count: NRI_PROMPTS.length,
  },
];

export const DEFAULT_MUSLIM_DATA: CustomerData = {
  templateMode: 'custom',
  autoMatchBySection: true,
  layerMode: 'all-in-one',
  greetingTitle: 'Bismillah-ir-Rahman-ir-Rahim · Nikah Nama',
  groomName: 'Zaid',
  brideName: 'Aayat',
  groomParents: 'Mr. Tariq Siddiqui & Mrs. Farida Siddiqui',
  brideParents: 'Mr. Imran Qureshi & Mrs. Rukhsar Qureshi',
  weddingDate: '14 November 2026',
  eventTime: '7:30 PM Onwards',
  venueName: 'Taj Falaknuma Courtyard, Hyderabad',
  eventsTimeline: 'Rasm-e-Heena (12 Nov) · Nikah (13 Nov) · Dawat-e-Walima (14 Nov)',
  dressCode: 'Emerald & Ivory Couture',
  aspectRatio: '9:16',
  targetTool: 'universal',
};

export const DEFAULT_ROYAL_DATA: CustomerData = {
  templateMode: 'custom',
  autoMatchBySection: true,
  layerMode: 'all-in-one',
  greetingTitle: 'Shubh Vivaah · Royal Proclamation',
  groomName: 'Kunwar Aarav',
  brideName: 'Ananya',
  groomParents: 'Maharaja Rajeshwar Singhania & Maharani Sunita Singhania',
  brideParents: 'Thakur Vikramaditya Rathore & Thakurani Kavita Rathore',
  weddingDate: '12 February 2027',
  eventTime: '8:00 PM Onwards',
  venueName: 'Rambagh Heritage Palace, Jaipur',
  eventsTimeline: 'Haldi (10 Feb) · Royal Sangeet (11 Feb) · Baraat & Pheras (12 Feb)',
  dressCode: 'Regal Bandhgala & Heritage Saree',
  aspectRatio: '9:16',
  targetTool: 'universal',
};

export const DEFAULT_NRI_DATA: CustomerData = {
  templateMode: 'custom',
  autoMatchBySection: true,
  layerMode: 'all-in-one',
  greetingTitle: 'Save the Date · Destination Celebration',
  groomName: 'Rohan',
  brideName: 'Meera',
  groomParents: 'Dr. Sanjay Kapoor & Mrs. Priya Kapoor (London)',
  brideParents: 'Mr. Devansh Verma & Mrs. Anjali Verma (New York)',
  weddingDate: '19 June 2027',
  eventTime: '5:30 PM Sunset Ceremony',
  venueName: 'Villa Balbianello, Lake Como, Italy',
  eventsTimeline: 'Welcome Aperitivo (18 Jun) · Sunset Vows (19 Jun) · Brunch (20 Jun)',
  dressCode: 'Black Tie & Pastel Couture',
  aspectRatio: '9:16',
  targetTool: 'universal',
};

export const PLACEHOLDER_GUIDE = [
  { token: '[GREETING_TITLE]', label: 'Opening Blessing / Title', example: 'Bismillah · Nikah Mubarak / Shubh Vivaah' },
  { token: '[GROOM_NAME]', label: 'Groom First Name', example: 'Zaid / Aarav / Rohan' },
  { token: '[BRIDE_NAME]', label: 'Bride First Name', example: 'Aayat / Ananya / Meera' },
  { token: '[GROOM_PARENTS]', label: 'Groom Parents Names', example: 'Mr. Tariq & Mrs. Farida Siddiqui' },
  { token: '[BRIDE_PARENTS]', label: 'Bride Parents Names', example: 'Mr. Imran & Mrs. Rukhsar Qureshi' },
  { token: '[WEDDING_DATE]', label: 'Main Ceremony Date', example: '14 November 2026' },
  { token: '[EVENT_TIME]', label: 'Ceremony Timing', example: '7:30 PM Onwards' },
  { token: '[VENUE_NAME]', label: 'Palace / Destination Venue', example: 'Villa Balbianello, Lake Como' },
  { token: '[EVENTS_TIMELINE]', label: 'Multi-Day Functions', example: 'Mehndi · Nikah · Walima' },
  { token: '[DRESS_CODE]', label: 'Guest Attire Theme', example: 'Emerald & Ivory Couture' },
  { token: '[ASPECT_RATIO]', label: 'Video Frame Ratio', example: '9:16 (Reels/WhatsApp) or 16:9 (Cinema)' },
];

export const MARKETPLACE_COPY = {
  productTitle:
    '50 Luxury Cinematic AI Wedding Video Prompts — Signature 20 + 10 Muslim + 10 Royal + 10 NRI Destination (Veo 3, Seedance, Kling & Sora Ready)',
  shortTagline:
    '100% Copyright-Free Hyper-Realistic 8K Prompts + Customer Data Placeholder System + Step-by-Step PDF Manual',
  suggestedPricing: [
    { platform: 'Gumroad / Payhip', tier: 'Complete 50-Prompt Vault', price: '$29 – $49', notes: 'PDF Manual + 4 Separate Section Packs (TXT/JSON)' },
    { platform: 'Superprofile / Ownstreet (India)', tier: 'Creator + Commercial Kit', price: '₹799 – ₹1,499', notes: 'Sell 50-Pack or split Muslim / Royal / NRI mini packs' },
    { platform: 'PromptBase / Ko-fi', tier: 'Category Mini-Bundles', price: '$9.99 / 10-Pack · $34 Full', notes: 'NRI International Pack converts at high global rates' },
  ],
  salesDescription: `Create breathtaking, studio-grade 8K AI wedding invitation & Save-the-Date videos in minutes — with zero copyright claims and zero expensive After Effects templates.

WHAT'S INSIDE THIS 50-PROMPT STUDIO VAULT (4 SEPARATE SECTIONS):
• Section 1: 20 Signature Upgraded Styles (hyper-realistic 8K cinema with 120fps petals, crystal domes, marble doors & smooth transitions)
• Section 2: 10 Muslim Wedding Invitations (Nikah Nama, Dawat-e-Walima, Rasm-e-Heena, Majlis & Zardozi styles)
• Section 3: 10 Royal Heritage & Palace Looks (Lake Pichola, Sheesh Mahal, Stepwell Diyas, Kundan & Royal Barat)
• Section 4: 10 NRI & International Luxury Destinations (Lake Como, Amalfi, Swiss Alps, Santorini, Paris, Dubai, London, Bali, Tuscany, Maldives)
• Built-in [PLACEHOLDER] System so you or your clients can swap names, parents, dates, venues, and events in 30 seconds
• Formatted for Google Veo 3, ByteDance Seedance (beat-by-beat timestamps), Kling AI, Sora & Runway
• Step-by-Step Illustrated PDF Manual + Commercial Resell Rights`,
  licenseText: `COMMERCIAL USAGE & COPYRIGHT-FREE GUARANTEE:
All 50 prompt frameworks in this vault describe original architectural motifs, natural botanical physics, bespoke lighting, and royalty-free ambient sound cues. No copyrighted characters, brand trademarks, celebrity likenesses, or copyrighted audio tracks are included. Buyers are granted full commercial rights to generate, customize, and sell finished AI wedding videos to unlimited wedding clients.`,
};
