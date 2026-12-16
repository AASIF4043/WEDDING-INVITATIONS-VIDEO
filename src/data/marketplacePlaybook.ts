export interface PlatformPlaybook {
  id: string;
  name: string;
  region: string;
  coverSpec: string;
  pricingLadder: string;
  funnelStrategy: string;
  proTip: string;
}

export const PLATFORM_PLAYBOOKS: PlatformPlaybook[] = [
  {
    id: 'superprofile',
    name: 'Superprofile',
    region: 'India (UPI · Cards)',
    coverSpec: '1280×720 Cover + 1080×1080 Square Icon',
    pricingLadder: '₹299 (10-Pack) · ₹499 (20 Signature) · ₹999 (All 50 Vault) · ₹2,499 (Done-For-You Video)',
    funnelStrategy:
      'Run daily Instagram Reels showing 1 Muslim/Royal sample video. Pin a comment automation keyword ("SHAADI" or "NIKAH") that auto-DMs your Superprofile ₹299 tripwire link, with ₹999 All-50 Vault as Order Bump.',
    proTip: 'Enable WhatsApp Automated Delivery + instant PDF download so Indian buyers get the link right inside WhatsApp.',
  },
  {
    id: 'gumroad',
    name: 'Gumroad',
    region: 'Global (USD · Cards/PayPal)',
    coverSpec: '1280×720 Cover + 1080×1080 Thumbnail',
    pricingLadder: '$12 (10-Pack) · $19 (20 Signature) · $39 (All 50 Master Vault) · $79 (Agency Bundle)',
    funnelStrategy:
      'Use Gumroad’s 3-Tier Pricing on one listing: Tier 1 ($12 Starter 10-Pack), Tier 2 ($39 Full 50 Vault — Mark "Most Popular"), Tier 3 ($79 Full Vault + Commercial Certificate + CapCut Overlay Guide).',
    proTip: 'Turn on "Gumroad Discover" with 30% Affiliate Commission so wedding & AI creators promote your product for free.',
  },
  {
    id: 'payhip',
    name: 'Payhip',
    region: 'Global / UK / EU (Auto-VAT)',
    coverSpec: '1280×720 Product Image',
    pricingLadder: '$9.99 (10-Pack) · $17 (20 Signature) · $34 (All 50 Vault)',
    funnelStrategy:
      'Use Payhip’s built-in "Cross-Sell Discount Popup": when a buyer puts the $9.99 Muslim or NRI Pack in their cart, offer the remaining 40 prompts for just +$15 extra.',
    proTip: 'Create a 20% launch coupon ("ROYAL20") valid for 48 hours on Instagram Stories to trigger fast urgency.',
  },
  {
    id: 'ownstreet',
    name: 'Ownstreet',
    region: 'India Creators (Zero Hassle)',
    coverSpec: '1080×1080 Square Card + 1280×720 Banner',
    pricingLadder: '₹249 (10-Pack) · ₹449 (20 Signature) · ₹899 (All 50 Master Pack)',
    funnelStrategy:
      'Put your Ownstreet storefront link in your Instagram Bio and YouTube Shorts pinned comments. Bundle 10 Muslim + 10 Royal + 10 NRI as separate cards so buyers browse by community.',
    proTip: 'Upload 2–3 sample 9:16 preview videos directly into the gallery carousel before the Checkout button.',
  },
  {
    id: 'promptbase',
    name: 'PromptBase',
    region: 'AI Prompt Buyers (Search Traffic)',
    coverSpec: '1080×1080 Square Thumbnail + Output Previews',
    pricingLadder: '$6.99 (10-Pack) · $9.99 (20 Signature) · $14.99 (Targeted Niche Pack)',
    funnelStrategy:
      'PromptBase converts best on lower-priced focused packs with clear output demos. List 4 separate prompts/packs ("Muslim Nikah Veo 3", "Royal Palace Seedance", "Lake Como NRI", "Rose Garden 22s").',
    proTip: 'Include exact [GROOM_NAME] & [WEDDING_DATE] instructions in the Testing Prompt field so PromptBase reviewers approve it on first check.',
  },
  {
    id: 'kofi',
    name: 'Ko-fi & Etsy Digital',
    region: 'Global Creators & Brides',
    coverSpec: '1280×720 (Ko-fi) · 1080×1080 (Etsy)',
    pricingLadder: '$10 / Pay-What-You-Want (Ko-fi) · $14.99–$39 (Etsy Digital Download)',
    funnelStrategy:
      'On Ko-fi (0% platform fee on Shop), offer the 10-Pack at $10+ Pay-What-You-Want to build reviews fast. On Etsy, target brides searching "Indian wedding video invitation template" with your PDF + Commercial License.',
    proTip: 'On Etsy, include the "Commercial Client License Certificate PDF" as Page 2 so wedding planners & Etsy shops buy the $39 tier.',
  },
];

export const SELLER_BONUS_ASSETS = {
  autoDeliveryMessage: `Thank you for purchasing the Noor & Crown AI Wedding Video Prompt Vault! 🎉

Inside your download folder you will find:
1. Your ready-to-use PDF Prompt Manual (22s Hold-to-Read Edition — Veo 3, Seedance, Kling & Sora ready)
2. Copy-Paste .TXT Prompt Pack with [PLACEHOLDER] tags
3. Commercial Client Usage License Certificate PDF (create & sell unlimited wedding videos to clients!)

QUICK 3-STEP START:
Step 1: Replace [GROOM_NAME], [BRIDE_NAME], [WEDDING_DATE], [VENUE_NAME] & [EVENTS_TIMELINE].
Step 2: Paste into Google Veo 3, Seedance, or Kling AI (choose 9:16 for WhatsApp/Reels).
Step 3: Want zero spelling mistakes on long names? Use the Zero-Text Background prompt + add crisp text in CapCut!

Need help? Reply anytime—happy creating!`,
  objectionReplies: [
    {
      question: '"Will AI misspell Indian/Muslim names?"',
      reply:
        'Included inside the pack is our Zero-Text 8K Background Mode + CapCut Overlay Sheet! You get flawless 8K cinematic animation without garbled letters and drop crisp gold text in 2 minutes.',
    },
    {
      question: '"Can I use this on my phone without a PC?"',
      reply:
        'Yes! 100% mobile friendly. Copy any prompt from the PDF on your phone, paste into Veo / Kling / Seedance web or app, and stitch audio in CapCut mobile.',
    },
    {
      question: '"Can I sell videos made with this to wedding clients?"',
      reply:
        'Yes! Every pack includes a signed Commercial Client Usage Certificate PDF. Studios & freelancers charge ₹2,500–₹6,000 ($50–$150) per custom wedding invite.',
    },
  ],
  seoTags:
    'AI wedding invitation prompt, Veo 3 wedding video prompt, Seedance wedding prompt, Muslim Nikah AI invite, Royal Indian wedding video prompt, NRI Lake Como save the date prompt, copyright free wedding video reel, digital wedding invite business',
};
