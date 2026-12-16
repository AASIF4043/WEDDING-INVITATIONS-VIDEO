import { PromptCategory, WeddingPrompt } from '../types';

export type RawWeddingPrompt = Omit<
  WeddingPrompt,
  'showcaseVideoFile' | 'showcaseLabel' | 'sfxTimestamps'
>;

export const SHOWCASE_VIDEOS = {
  roseGarden: {
    file: './assets/aistudio/01-rose-garden_ca605b5e.mp4',
    label: 'Ref Demo 01 · Rose Garden',
  },
  royalEmerald: {
    file: './assets/aistudio/02-royal-emerald_b069e6da.mp4',
    label: 'Ref Demo 02 · Royal Emerald',
  },
  lotusPastel: {
    file: './assets/aistudio/03-lotus-pastel_d74bee81.mp4',
    label: 'Ref Demo 03 · Lotus Pastel',
  },
  marigoldMehendi: {
    file: './assets/aistudio/04-marigold-mehendi_74ec6d04.mp4',
    label: 'Ref Demo 04 · Marigold Mehendi',
  },
  midnightGold: {
    file: './assets/aistudio/05-midnight-gold_e02ba5bd.mp4',
    label: 'Ref Demo 05 · Midnight Gold',
  },
  peacockRoyale: {
    file: './assets/aistudio/06-peacock-royale_bebdbadd.mp4',
    label: 'Ref Demo 06 · Peacock Royale',
  },
  ivoryPearl: {
    file: './assets/aistudio/07-ivory-pearl_394469c9.mp4',
    label: 'Ref Demo 07 · Ivory Pearl',
  },
  twilightLanterns: {
    file: './assets/aistudio/08-twilight-lanterns_bb0169c5.mp4',
    label: 'Ref Demo 08 · Twilight Lanterns',
  },
  kumkumRed: {
    file: './assets/aistudio/09-kumkum-red_ce864e79.mp4',
    label: 'Ref Demo 09 · Kumkum Red',
  },
  springButterfly: {
    file: './assets/aistudio/10-spring-butterfly_6caf2463.mp4',
    label: 'Ref Demo 10 · Spring Butterfly',
  },
  noirChampagne: {
    file: './assets/aistudio/11-noir-champagne_544f4deb.mp4',
    label: 'Ref Demo 11 · Noir Champagne',
  },
  burgundyOpulence: {
    file: './assets/aistudio/12-burgundy-opulence_1f6175f2.mp4',
    label: 'Ref Demo 12 · Burgundy Opulence',
  },
  sapphireSilver: {
    file: './assets/aistudio/13-sapphire-silver_0720aa8c.mp4',
    label: 'Ref Demo 13 · Sapphire Silver',
  },
  ivoryMarble: {
    file: './assets/aistudio/14-ivory-marble_d80dc630.mp4',
    label: 'Ref Demo 14 · Ivory Marble',
  },
  blushRosegold: {
    file: './assets/aistudio/15-blush-rosegold_60295aad.mp4',
    label: 'Ref Demo 15 · Blush Rose Gold',
  },
  plumAmethyst: {
    file: './assets/aistudio/16-plum-amethyst_cebafa2a.mp4',
    label: 'Ref Demo 16 · Plum Amethyst',
  },
  sandstoneSunset: {
    file: './assets/aistudio/17-sandstone-sunset_cd4e2d47.mp4',
    label: 'Ref Demo 17 · Sandstone Sunset',
  },
  oceanPearl: {
    file: './assets/aistudio/18-ocean-pearl_f82ca4e9.mp4',
    label: 'Ref Demo 18 · Ocean Pearl',
  },
  sageGold: {
    file: './assets/aistudio/19-sage-gold_dfd6add8.mp4',
    label: 'Ref Demo 19 · Sage & Gold',
  },
  jadePalace: {
    file: './assets/aistudio/20-jade-palace_c7cb9297.mp4',
    label: 'Ref Demo 20 · Jade Palace',
  },
} as const;

const PROMPT_VIDEO_MAP: Record<string, { file?: string; label?: string; sfx: string }> = {
  // 20 Signature Upgraded (mapped 1-to-1 to the 20 uploaded Reference MP4s)
  'sig-01': { ...SHOWCASE_VIDEOS.roseGarden, sfx: '0.0s Morning Breeze · 2.5s Door Swing & Petal Whoosh · 6.0s Crystal Chime · 9.5s String Swell' },
  'sig-02': { ...SHOWCASE_VIDEOS.royalEmerald, sfx: '0.0s Silk Rustle · 2.8s Lattice Unlatch · 5.5s Flame Ignite Spark · 9.0s Harp Glissando' },
  'sig-03': { ...SHOWCASE_VIDEOS.lotusPastel, sfx: '0.0s Gentle Water Ripple · 3.0s Petal Unfold · 6.0s Airy Wind Sweep · 9.2s Santoor Chord' },
  'sig-04': { ...SHOWCASE_VIDEOS.marigoldMehendi, sfx: '0.0s Dholak Tap · 2.6s Garland Parting Whoosh · 6.0s Brass Spin Click · 9.0s Festive Chime' },
  'sig-05': { ...SHOWCASE_VIDEOS.midnightGold, sfx: '0.0s Satin Ribbon Slide · 2.5s Velvet Lid Lift · 6.0s Keyhole Lock Click · 9.2s Deep Cello Swell' },
  'sig-06': { ...SHOWCASE_VIDEOS.peacockRoyale, sfx: '0.0s Silk Fan Unfurl · 3.0s Bansuri Flourish · 6.2s Wax Seal Crack · 9.0s Gold Sparkle' },
  'sig-07': { ...SHOWCASE_VIDEOS.ivoryPearl, sfx: '0.0s Sheer Veil Flutter · 3.0s Soft Acoustic Harmonic · 6.0s Thread Shimmer · 9.0s Pearl Chime' },
  'sig-08': { ...SHOWCASE_VIDEOS.twilightLanterns, sfx: '0.0s Night Breeze · 2.8s Lantern Ignite Whoosh · 6.0s Stardust Shimmer · 9.0s Cello Sustain' },
  'sig-09': { ...SHOWCASE_VIDEOS.kumkumRed, sfx: '0.0s Silk Unwrap · 3.0s Shehnai Note · 6.0s Heavy Paper Page Turn · 9.2s Rose Petal Drop' },
  'sig-10': { ...SHOWCASE_VIDEOS.springButterfly, sfx: '0.0s Soft Wing Flutter · 2.8s Glasshouse Chime · 6.0s Topiary Gate Slide · 9.0s Garden Birdsong' },
  'sig-11': { ...SHOWCASE_VIDEOS.noirChampagne, sfx: '0.0s Cotton Paper Slide · 3.0s Vinyl Warmth · 6.0s Gold Dust Brush Sweep · 9.0s Piano Chord' },
  'sig-12': { ...SHOWCASE_VIDEOS.burgundyOpulence, sfx: '0.0s Velvet Curtain Rise · 3.2s String Crescendo · 6.0s Champagne Cork & Fizz · 9.0s Card Flip' },
  'sig-13': { ...SHOWCASE_VIDEOS.sapphireSilver, sfx: '0.0s Crystal Tinkle · 2.5s Ice Prism Shatter · 6.0s Celestial Harp · 9.0s Starlight Ping' },
  'sig-14': { ...SHOWCASE_VIDEOS.ivoryMarble, sfx: '0.0s Marble Door Glide · 3.0s Harp Arpeggio · 6.0s Hourglass Sand Trickle · 9.0s Chime Bell' },
  'sig-15': { ...SHOWCASE_VIDEOS.blushRosegold, sfx: '0.0s Card Fan Slide · 3.0s Delicate Piano · 6.0s Foil Sticker Peel · 9.0s Rose Petal Swell' },
  'sig-16': { ...SHOWCASE_VIDEOS.plumAmethyst, sfx: '0.0s Brass Iris Click · 2.8s Mechanical Whir · 6.0s Spotlight Hum · 9.0s Warm Pad Swell' },
  'sig-17': { ...SHOWCASE_VIDEOS.sandstoneSunset, sfx: '0.0s Sand Swirl · 3.0s Desert Wind · 6.0s Sunrise Brass Swell · 9.0s Sarangi Pluck' },
  'sig-18': { ...SHOWCASE_VIDEOS.oceanPearl, sfx: '0.0s Ocean Surf · 2.8s Pearl Shimmer · 6.0s Turquoise Wave Wash · 9.0s Glass Harp' },
  'sig-19': { ...SHOWCASE_VIDEOS.sageGold, sfx: '0.0s Leaf Rustle · 3.0s Morning Mist · 6.0s Pleated Paper Unfold · 9.0s Acoustic Guitar' },
  'sig-20': { ...SHOWCASE_VIDEOS.jadePalace, sfx: '0.0s Crystal Glass Lift · 3.0s Petal Swirl · 6.0s Deep Brass Gong Ring · 9.0s Orchestral Swell' },

  // 10 Muslim Styles (Personal Muslim Nikah Video Engine — NO old MP4s!)
  'mus-01': { sfx: '0.0s Courtyard Fountain · 3.0s Oud Pluck · 6.0s Morning Mist Chime · 9.0s Warm Pad' },
  'mus-02': { sfx: '0.0s Cedar Door Open · 3.0s Fanoos Flame Ignite · 6.0s Qanun Harp · 9.0s Banquet Swell' },
  'mus-03': { sfx: '0.0s Tabla Groove · 3.0s Jasmine Curtain · 6.0s Brass Spin · 9.0s Festive Claps' },
  'mus-04': { sfx: '0.0s Fountain Nib Scratch · 3.0s Oud Harmonic · 6.0s Parchment Fold · 9.0s Gold Bell' },
  'mus-05': { sfx: '0.0s Water Ripple · 3.0s Petal Splash · 6.0s Bowed Strings · 9.0s Rose Shimmer' },
  'mus-06': { sfx: '0.0s Incense Crack · 3.0s Oud Deep Solo · 6.0s Smoke Whoosh · 9.0s Warm Brass Chime' },
  'mus-07': { sfx: '0.0s Cashmere Slide · 3.0s Soft Harp · 6.0s Pearl Glint · 9.0s Piano Resolve' },
  'mus-08': { sfx: '0.0s Chandelier Shimmer · 3.0s Orchestral Strings · 6.0s Petal Rain · 9.0s Grand Finale' },
  'mus-09': { sfx: '0.0s Velvet Clasp Snap · 3.0s Cotton Card Slide · 6.0s Gold Shimmer · 9.0s Soft Acoustic' },
  'mus-10': { sfx: '0.0s Desert Breeze · 3.0s Lantern Glow · 6.0s Oud Melody · 9.0s Starlight Ping' },

  // 10 Royal Styles (Personal Royal Palace Video Engine — NO old MP4s!)
  'roy-01': { sfx: '0.0s Lake Water Lap · 3.0s Bansuri Flute · 6.0s Torchlight Whoosh · 9.0s Royal Swell' },
  'roy-02': { sfx: '0.0s Diya Flame Spark · 3.0s Mirror Crystal Ping · 6.0s Sitar Resonance · 9.0s Warm Echo' },
  'roy-03': { sfx: '0.0s Wind Banner Snap · 3.0s Brass Horn Fanfare · 6.0s Dhol Heartbeat · 9.0s Fort Echo' },
  'roy-04': { sfx: '0.0s Veena Pluck · 3.0s Temple Bell · 6.0s Stained-Glass Shimmer · 9.0s Durbar Strings' },
  'roy-05': { sfx: '0.0s Brass Clasp Click · 3.0s Emerald Glint · 6.0s Cello Sustain · 9.0s Royal Seal' },
  'roy-06': { sfx: '0.0s Crystal Clink · 3.0s Waltz Strings · 6.0s Marble Reflection Whoosh · 9.0s Gala Chord' },
  'roy-07': { sfx: '0.0s Flame Flicker · 3.0s Deep Flute · 6.0s Water Ripple · 9.0s Meditative Chime' },
  'roy-08': { sfx: '0.0s Brass Nagada Hit · 3.0s Petal Burst · 6.0s Royal Fanfare · 9.0s Celebration Bell' },
  'roy-09': { sfx: '0.0s Brass Stamp Lift · 3.0s Parchment Unroll · 6.0s Regal Horn · 9.0s Wax Seal' },
  'roy-10': { sfx: '0.0s Shutter Unlatch · 3.0s Cold-Sparkler Crackle · 6.0s Acoustic Swell · 9.0s Night Shimmer' },

  // 10 NRI & International Luxury Styles (Personal NRI Destination Video Engine — NO old MP4s!)
  'nri-01': { sfx: '0.0s Lake Boat Wake · 3.0s Italian Mandolin · 6.0s Sunflare Whoosh · 9.0s Riviera Strings' },
  'nri-02': { sfx: '0.0s Coastal Breeze · 3.0s Acoustic Guitar · 6.0s Linen Curtain Wipe · 9.0s Sea Horizon' },
  'nri-03': { sfx: '0.0s Winter Wind · 3.0s Felt Piano · 6.0s Fireplace Crackle · 9.0s Warm Chime' },
  'nri-04': { sfx: '0.0s Aegean Breeze · 3.0s Dreamy Harp · 6.0s Silk Veil Sweep · 9.0s Sunset Swell' },
  'nri-05': { sfx: '0.0s French Door Open · 3.0s Parisian Piano · 6.0s Champagne Pour · 9.0s Jazz Brush' },
  'nri-06': { sfx: '0.0s Modern Bass Swell · 3.0s Glass Reflection · 6.0s Skyline Shimmer · 9.0s Clean Resolve' },
  'nri-07': { sfx: '0.0s Morning Birdsong · 3.0s Chamber Cello · 6.0s Mist Dissolve · 9.0s Classical Harp' },
  'nri-08': { sfx: '0.0s Ocean Crash · 3.0s Tropical Guitar · 6.0s Spray Mist Whoosh · 9.0s Sunset Chord' },
  'nri-09': { sfx: '0.0s Summer Cicada Dusk · 3.0s Warm Acoustic · 6.0s Bistro Light Glow · 9.0s Strings' },
  'nri-10': { sfx: '0.0s Lagoon Ripple · 3.0s Ambient Marimba · 6.0s Silk Billow · 9.0s Calm Resolve' },
};

export function attachShowcaseMetadata(raw: RawWeddingPrompt[]): WeddingPrompt[] {
  return raw.map((item) => {
    const meta = PROMPT_VIDEO_MAP[item.id] ?? {
      sfx: '0.0s Ambient Intro · 3.0s Smooth Reveal · 6.0s Transition Whoosh · 9.0s Musical Swell',
    };
    return {
      ...item,
      showcaseVideoFile: meta.file,
      showcaseLabel: meta.label,
      sfxTimestamps: meta.sfx,
    };
  });
}

export const SELLER_AUDIT_AND_PLAN = {
  missingGapsFixed: [
    {
      gap: 'Culturally Accurate Video Demos Per Section',
      fix: 'Muslim styles now render dedicated Islamic Crescent, 8-Point Star & Fanoos Lantern personal video reels with Muslim names (Zaid & Aayat); Royal styles render Rajasthani Jharokha, Diya & Velvet Curtain reels with Royal names (Kunwar Aarav & Rajkumari Ananya); NRI styles render Lake Como, Alps & Paris reels with NRI names (Rohan & Meera).',
    },
    {
      gap: 'AI Text-Glitch Risk on Long Indian & Muslim Names',
      fix: 'Added a 1-click "Zero-Text Background Mode" toggle. Smart creators generate the 8K video WITHOUT garbled AI text, then drop crisp Cormorant Garamond / Cinzel typography in CapCut/Canva in 2 minutes—zero client rejections.',
    },
    {
      gap: 'Missing Audio & SFX Timing Blueprint',
      fix: 'Added exact second-by-second SFX timestamps (0.0s, 3.0s, 6.0s, 9.0s) and royalty-free music search keywords on every prompt so reels sound like a studio ad.',
    },
    {
      gap: 'No Ready-Made Sales Funnel or Pricing Ladder',
      fix: 'Added a complete 30-Day Launch Plan, Tripwire-to-High-Ticket pricing ladder, Instagram Reels hook scripts, and WhatsApp DM scripts tailored for Superprofile, Gumroad, Payhip, Ownstreet, PromptBase, and Ko-fi.',
    },
  ],
  launchPlan: [
    {
      phase: 'Days 1–3 · Storefront & Value Stack',
      actions:
        'List 2 products: (1) ₹299 / $9 Tripwire "10 Muslim or 10 Royal Mini Pack" and (2) ₹999 / $39 "Complete 50-Prompt Master Vault + PDF Manual + CapCut Overlay Guide". Put 3 side-by-side 9:16 showcase reels at the top of your Superprofile & Gumroad page.',
    },
    {
      phase: 'Days 4–14 · Reels & Shorts Organic Engine',
      actions:
        'Post 1 daily 15-second Instagram Reel & YouTube Short using one of your showcase videos with the hook: "Stop paying ₹5,000 for wedding invite templates—generate 8K cinematic invites in 2 minutes." Pin a ManyChat / comment keyword ("WEDDING") that auto-DMs your Superprofile/Gumroad link.',
    },
    {
      phase: 'Days 15–24 · B2B Wedding Photographer Outreach',
      actions:
        'DM 20 local wedding photographers, invitation designers, and freelance video editors daily on Instagram. Pitch them the Commercial License pack ("Charge couples ₹3,500 per AI Save-the-Date using these 50 ready prompts"). B2B buyers buy full bundles immediately.',
    },
    {
      phase: 'Days 25–30 · High-Ticket Done-For-You Upsell',
      actions:
        'Add a ₹2,999 / $79 Order Bump or Upsell on Gumroad/Superprofile: "Don’t want to edit? Send your couple details & get a custom 30-sec 4K video delivered in 24 hours." This turns ₹999 prompt buyers into ₹3,998 high-margin orders.',
    },
  ],
  hookScripts: [
    'Reel Hook (India / Superprofile): "Shaadi season aa raha hai—ye ₹5,000 wali royal wedding invitation video aap sirf ek AI prompt copy-paste karke bana sakte ho. Comment ROYAL for the 50-Prompt PDF Vault!"',
    'Reel Hook (Global / NRI / Gumroad): "How luxury wedding studios make $150 Save-the-Date reels in Lake Como & Jaipur aesthetics without hiring a 3D team. Link in bio for all 50 Veo 3 & Seedance prompts."',
    'WhatsApp B2B Pitch (Photographers): "Hi [Name], saw your wedding reels! I built a 50-style Copyright-Free AI Wedding Invitation Prompt Vault (10 Muslim + 10 Royal + 10 NRI + 20 Signature) with zero-text-glitch background mode + PDF manual. You can sell custom 8K invites to your couples for ₹3,000–₹5,000 each. Want to see 3 sample demos?"',
  ],
};

export function formatCategoryTitle(cat: PromptCategory): string {
  switch (cat) {
    case 'signature':
      return '20 Signature Upgraded';
    case 'muslim':
      return '10 Muslim Wedding';
    case 'royal':
      return '10 Royal Palace';
    case 'nri':
      return '10 NRI & Global';
  }
}
