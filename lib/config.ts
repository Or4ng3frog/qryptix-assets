// ============================================================
//  QRYPTIX — Central configuration
//  Edit content here. The buy-flow flag gates the live purchase.
// ============================================================

export const FEATURES = {
  // Env-driven. Flip NEXT_PUBLIC_BUY_FLOW_ENABLED=true ONLY after: audit published
  // + entity finalized + multisig treasury live + testnet purchase verified.
  // Defaults to false when the env var is unset.
  BUY_FLOW_ENABLED: process.env.NEXT_PUBLIC_BUY_FLOW_ENABLED === 'true',
  // Opens the email waitlist. Also needs the BREVO_* server variables.
  WAITLIST_ENABLED: process.env.NEXT_PUBLIC_WAITLIST_ENABLED === 'true',
  // Show the bonus campaign (set real end date when ready)
  BONUS_CAMPAIGN_ENABLED: false,
} as const;

// Active presale stage parameters — the single server-trusted source for
// price/limits/caps used by /api/purchase validation.
export const PURCHASE_PARAMS = {
  phaseCode: 'P1',
  stage: 1,
  priceUsd: 0.006,
  stageAllocationQtx: 17_000_000,
  minUsd: 50,
  maxUsdPerWallet: 25_000,
} as const;

export const SITE = {
  name: 'Qryptix',
  ticker: 'QTX',
  tagline: 'A practical multi-utility token on Base.',
  description:
    'QTX is a planned ERC-20 token on Base for cosmetic items in games, starting with Galactic Idle Saga, plus a proposed hardware rewards layer. Built by a solo founder.',
  domain: 'qryptix.io',
  email: 'dennis@qryptix.io',
  // TODO: replace with real verified contract address
  contractAddress: '0x0000000000000000000000000000000000000000',
  basescanUrl: 'https://basescan.org/token/0x0000000000000000000000000000000000000000',
  network: 'Base · L2',
  chainId: 8453,
  totalSupply: '1,000,000,000',
  lpLock: '12 months',
  presaleTarget: 'Q3 2027',
  tgeTarget: 'Q4 2027',
} as const;

export const SOCIALS = {
  github: 'https://github.com/Or4ng3frog/qryptix-assets',
  linkedin: 'https://www.linkedin.com/in/dennis-klahn-63022a204/',
} as const;

export const FOUNDER = {
  name: 'Dennis Klahn',
  role: 'Founder & sole operator',
  location: 'Bremen, Germany',
  // TODO: replace with real photo path in /public
  photo: '/founder.jpg',
  initials: 'DK',
  bio: `Independent developer and entrepreneur with 10+ years across e-commerce, algorithmic trading, and content publishing. Builder of multiple production projects — a Next.js commerce platform, an MQL5 algorithmic trading system, and a financial content platform. Qryptix is operated as a solo project: no fake team, no inflated org chart. The face on this page is the person you can hold accountable.`,
} as const;

// Provider identification for the Impressum (same details as klahn-consulting.de).
// Replace once a separate operating entity runs Qryptix.
export const OPERATOR = {
  name: 'Dennis Klahn',
  business: 'Klahn Consulting',
  street: 'Theresenstraße 36',
  city: '28203 Bremen',
  country: 'Deutschland',
  phone: '+49 151 50775565',
  email: 'info@klahn-consulting.de',
} as const;

// Email list only. Never promise tokens, prices or allocations here.
export const WAITLIST = {
  opens: '1 January 2027',
  intro: 'Get an email when there is something real to see, from the first game integration to the launch requirements.',
  points: ['Progress on QTX in Galactic Idle Saga', 'Entity, contract and audit milestones', 'No payment and no wallet needed'],
  note: 'Joining is free and gives no right to tokens, prices or an allocation.',
} as const;

// Planned gaming utility. Nothing here is live; keep the wording conditional.
export const GAMING = {
  gameName: 'Galactic Idle Saga',
  gameUrl: 'https://galacticidlesaga.com',
  intro: 'QTX is planned as a way to unlock cosmetic items in games. The first one would be Galactic Idle Saga, a sci-fi idle RPG by the same founder.',
  steps: [
    { icon: 'lock', title: 'Connect your wallet', desc: 'Players would link a wallet to their game account on the Qryptix website, outside the game itself.' },
    { icon: 'gamepad', title: 'Choose an item', desc: 'The web store would show items for each connected game, with the price in QTX.' },
    { icon: 'check', title: 'Use it in the game', desc: 'Once the payment is verified, the item would appear in the game account.' },
  ],
  unlocks: ['Hero skins and colony designs', 'Founder titles and profile frames', 'The season pass, with cosmetic rewards'],
  limits: ['No combat power for sale', 'Echoes stay earnable through play only', 'Items cannot be exchanged back for QTX or money'],
  status: 'This is a plan. The game is in development, the store does not exist yet and nothing can be bought with QTX today.',
} as const;

export type Phase = {
  id: string;
  price: number;
  allocation: string;
  raiseTarget: string;
  active: boolean;
};

export const PHASES: Phase[] = [
  { id: 'P1', price: 0.006, allocation: '~17M QTX', raiseTarget: '~$100k', active: true },
  { id: 'P2', price: 0.015, allocation: '~20M QTX', raiseTarget: '~$300k', active: false },
  { id: 'P3', price: 0.03, allocation: '~25M QTX', raiseTarget: '~$750k', active: false },
  { id: 'P4', price: 0.06, allocation: '~30M QTX', raiseTarget: '~$1.8M', active: false },
  { id: 'P5', price: 0.125, allocation: '~28M QTX', raiseTarget: '~$3.5M', active: false },
];

// True once the real contract address replaces the zero-address placeholder.
// Gates public Basescan links so we never link to a 0x000… token page.
export const CONTRACT_PUBLISHED = !SITE.contractAddress.startsWith('0x0000000000');

export type Allocation = {
  name: string;
  pct: number;
  desc: string;
  color: string;
};

// Warm metallic ramp (premium dark luxe): bright gold → bronze → muted taupe
export const ALLOCATIONS: Allocation[] = [
  { name: 'Ecosystem · Miner Rewards', pct: 30, desc: 'Up to 48 months · degressive ~15% YoY · quarterly caps', color: '#F4D88A' },
  { name: 'Treasury / Grants', pct: 16, desc: '3-month cliff · 24-month linear · multisig-controlled', color: '#E3B341' },
  { name: 'Presale (P1–P5)', pct: 12, desc: '10% TGE · 90% linear over 8 months', color: '#D4A24A' },
  { name: 'Staking Rewards', pct: 12, desc: 'Up to 36 months · ~10% quarterly degressive', color: '#C28F3C' },
  { name: 'Liquidity & Market-Making', pct: 10, desc: 'Initial DEX liquidity · 12-month LP lock planned', color: '#A87B2E' },
  { name: 'Team', pct: 10, desc: '12-month cliff · 36-month linear vest', color: '#8A6A2B' },
  { name: 'Unallocated Reserve', pct: 6, desc: 'Multisig-controlled · future governance', color: '#6E5A2E' },
  { name: 'Advisors + Community', pct: 4, desc: 'Advisors: 6m cliff · Community: 25% TGE · 6m linear', color: '#51493A' },
];

export type Feature = {
  icon: string;
  title: string;
  desc: string;
};

export const WHY_FEATURES: Feature[] = [
  { icon: 'zap', title: 'Base L2 Speed', desc: "Built on Coinbase's Base. Sub-second confirmations, fees in fractions of a cent, full EVM compatibility." },
  { icon: 'cpu', title: 'Hardware Program', desc: 'QTX rewards are designed to track verified contributions from future Qryptix Miners. Hardware prototypes still require validation.' },
  { icon: 'gauge', title: 'Capped Emissions', desc: 'Degressive reward schedule with quarterly caps. Designed to prevent runaway inflation and protect long-term holders.' },
  { icon: 'lock', title: 'Planned LP Lock', desc: 'Initial liquidity is intended to be locked for 12 months at TGE. Team vesting is planned over 36 months after a 12-month cliff.' },
  { icon: 'shield', title: 'Planned Multisig', desc: 'A multisig treasury is required before purchases open. Quarterly transparency reports are planned.' },
  { icon: 'gamepad', title: 'Planned Game Store', desc: 'QTX is intended to unlock cosmetic items in games, starting with Galactic Idle Saga. The store is not live yet.' },
];

export type Miner = {
  tier: string;
  hashrate: string;
  power: string;
  price: string;
  glyph: string;
};

// DePIN / hardware layer — concept explainer. Framed as design intent (the
// miner program is pre-launch), NOT live network telemetry. Honest-marketing
// framing: targets/parameters only, never implied live earnings.
export const DEPIN = {
  intro:
    'The proposed Qryptix Miner network would use independent hardware and a planned on-chain rewards mechanism. The hardware and reward system are not operating yet; prototypes and reward rules need validation.',
  pillars: [
    { icon: 'cpu', title: 'Distributed miners', desc: 'Independent hardware operation is planned; no public fleet is running yet.' },
    { icon: 'gauge', title: 'Verifiable work', desc: 'On-chain contribution verification is part of the proposed design.' },
    { icon: 'boxes', title: 'Rewards routed on-chain', desc: '30% of fixed supply earmarked for the ecosystem & miner rewards layer.' },
    { icon: 'shield', title: 'Capped & degressive', desc: 'Emissions taper ~15% YoY with quarterly caps — sustainable by design.' },
  ],
  // Real protocol parameters (fixed by design), labelled as such — not a live feed.
  params: [
    { label: 'Miner rewards', value: '30%', sub: 'of fixed supply' },
    { label: 'Emissions', value: '~15%', sub: 'YoY degressive' },
    { label: 'Network', value: 'Base', sub: 'Ethereum L2' },
    { label: 'Supply', value: '1B', sub: 'fixed · QTX' },
  ],
};

export const MINERS: Miner[] = [
  { tier: 'Nano', hashrate: '~100 MH/s', power: '~100 W', price: '$299', glyph: '◇' },
  { tier: 'Core', hashrate: '~250 MH/s', power: '~250 W', price: '$699', glyph: '◈' },
  { tier: 'Pro', hashrate: '~500 MH/s', power: '~600 W', price: '$1,299', glyph: '◆' },
  { tier: 'Ultra', hashrate: '~1500 MH/s', power: '~1500 W', price: '$2,499', glyph: '⬢' },
];

export type RoadmapItem = {
  period: string;
  status: 'done' | 'now' | 'planned';
  title: string;
  items: string[];
};

export const ROADMAP: RoadmapItem[] = [
  { period: 'Q3 2025', status: 'done', title: 'Website v1 launched', items: ['Initial Qryptix website published'] },
  { period: 'Current work', status: 'now', title: 'Direct Purchase Preparation · Operating Entity', items: ['USDC direct purchase flow built, currently disabled', 'Operating entity, jurisdiction and EU regulatory path (MiCA) to be finalised', 'Audit and independent review still required', 'Whitepaper v1.3 published; updated release copy in review'] },
  { period: 'Q1–Q2 2027 · target', status: 'planned', title: 'Entity · Contract · Audit · Multisig', items: ['Operating entity and regulatory path finalised', 'Token contract completed; verified address and independent audit report published', 'Treasury configured as multisig', 'Claim and vesting mechanism tested'] },
  { period: 'During 2027 · no date yet', status: 'planned', title: 'First Game Integration', items: ['Player accounts and item store tested with a regular in-game currency first', 'Cosmetic items for Galactic Idle Saga, delivered through the web store', 'QTX payments only after contract, audit and legal review'] },
  { period: 'Q3 2027 · target', status: 'planned', title: 'Direct PreSale Opens', items: ['Only after entity, audit, multisig and legal requirements are complete', 'Final PreSale Terms, Refund Policy and required disclosures published beforehand', 'Direct purchase with USDC on Base · claim at TGE'] },
  { period: 'Q4 2027 · target', status: 'planned', title: 'TGE & Initial DEX Listing', items: ['Only after PreSale completion and claim readiness', 'TGE and claim portal launch', 'Initial DEX listing on Base · planned LP lock of 12 months', 'Planned vesting: 10% at TGE, 90% over 8 months'] },
  { period: 'After TGE · no date yet', status: 'planned', title: 'Hardware Prototype & Batch #1', items: ['Miner prototype must be validated before any manufacturing commitment', 'A shipping date will only be published after validation, production planning and required approvals', 'Firmware, device management and support ready before dispatch'] },
];

export const ROADMAP_NOTE = 'Q3 2027 for the PreSale and Q4 2027 for TGE are targets, not confirmed dates. Both depend on the preceding entity, audit and legal milestones and may move. Hardware has no date until a prototype has been validated.';

export type FaqItem = { q: string; a: string };

export const FAQS: FaqItem[] = [
  { q: 'Can I buy QTX today?', a: 'Not yet. Qryptix will use direct purchases with USDC on Base. The purchase flow remains disabled until the audit, operating entity, treasury and legal requirements are complete. No payment or allocation is accepted before then.' },
  { q: 'What would I use QTX for?', a: 'The planned use is unlocking cosmetic items in games, starting with Galactic Idle Saga. Neither the item store nor the game integration is live yet. QTX would not buy combat power, and items could not be exchanged back for QTX or money.' },
  { q: 'What do I get for joining the waitlist?', a: 'Email updates, nothing else. Joining is free and does not reserve tokens, a price or an allocation. You confirm by email and can unsubscribe at any time.' },
  { q: 'Who is behind Qryptix?', a: 'Dennis Klahn, independent developer based in Germany. Qryptix is currently a solo-founder project; the final operating entity and jurisdiction have not been published. LinkedIn and GitHub are linked in the Founder section.' },
  { q: 'Is the smart contract audited?', a: 'No independent audit report is linked here. Purchases will remain disabled until an independent audit has been completed, findings addressed and the report published.' },
  { q: 'How will I buy QTX?', a: 'When purchases open, connect a self-custody wallet on Base, enter your USDC amount, review the terms and approve the transfer. The server checks the confirmed on-chain payment before recording QTX in your dashboard. Claim begins at TGE.' },
  { q: 'When will tokens be claimable?', a: 'The current target for TGE is Q4 2027, conditional on the audit, legal setup and claim contract. The planned schedule is 10% at TGE and 90% vesting linearly over 8 months. Final claim terms and dates must be confirmed before purchases open.' },
  { q: 'What if the project fails or is delayed?', a: 'No payment is accepted while the sale is closed. Once purchases open, refund eligibility is governed by the published Refund Policy. QTX is speculative and could lose all value.' },
  { q: 'Where will Qryptix operate?', a: 'The final operating entity, jurisdiction and participant eligibility will be published before purchases open. Access may be restricted depending on applicable law.' },
  { q: 'Do I need to do KYC?', a: "KYC requirements at purchase time depend on jurisdiction and entity setup. We'll publish exact requirements before purchases open. You are responsible for complying with your local regulations." },
];

// ============================================================
//  PRE-SALE participation parameters
// ============================================================

export const PRESALE = {
  // Accepted payment currencies (Base network)
  currencies: ['USDC'] as const,
  // Per-wallet limits (USD-equivalent). null = no limit.
  minBuyUsd: 50,
  maxBuyUsd: 25000,
  // TODO: replace with real treasury wallet once entity + multisig live
  treasuryWallet: '0x0000000000000000000000000000000000000000',
  // The honest framing — never "investment"
  framing: 'Early Supporter / PreSale Participation',
} as const;

// Mandatory acknowledgement checkboxes before any purchase
export const PURCHASE_ACKS = [
  'I understand that Qryptix is an early-stage crypto project, that participation is speculative, and that no listing, liquidity, reward or value increase is guaranteed.',
  'I have read and accept the PreSale Terms, Refund Policy and Risk Disclosure.',
] as const;

// ============================================================
//  REFUND POLICY (display + dashboard logic)
// ============================================================

export const REFUND_ELIGIBLE = [
  'Any binding launch deadline stated in the final purchase terms is missed',
  'No viable token launch is carried out',
  'No functional claim / distribution system is provided',
  'The project is officially discontinued',
  'Legal or technical reasons prevent the launch',
] as const;

export const REFUND_NOT_ELIGIBLE = [
  'A buyer simply changes their mind',
  'The market price later falls',
  'The token does not rise after launch',
  'Exchange listings take longer than hoped',
  'General market risks materialise',
] as const;

export const REFUND_RULES = [
  'Requests are assessed under the final Refund Policy; no automatic refund after tokens are claimed or distributed',
  'Network / gas fees are generally not refundable',
  'Refund currency matches the original payment currency where possible',
  'Refund requests are submitted and tracked through the Dashboard',
] as const;

// Refund request lifecycle (used by dashboard + DB)
export const REFUND_STATUSES = [
  'not_requested',
  'requested',
  'under_review',
  'approved',
  'rejected',
  'paid',
] as const;
export type RefundStatus = (typeof REFUND_STATUSES)[number];

// ============================================================
//  RISK DISCLOSURE bullets
// ============================================================

export const RISKS = [
  'Qryptix is an early crypto project',
  'Participation is speculative',
  'Total loss of funds is possible',
  'No guarantee of value increase',
  'No guarantee of exchange listing',
  'No guarantee of liquidity',
  'No guaranteed rewards',
  'The hardware / reward layer is planned but not guaranteed',
  'The game store and game integrations are planned but not guaranteed',
  'Regulatory restrictions may apply depending on your country',
  'You are solely responsible for determining whether you may participate',
] as const;

// ============================================================
//  COMMUNITY
// ============================================================

export const COMMUNITY = {
  intro: 'Follow the public project repository or contact the founder directly. Community channels will be linked when they exist.',
  channels: [
    { name: 'GitHub', desc: 'Public project repository and code history', icon: 'github', href: SOCIALS.github, cta: 'View repository' },
    { name: 'LinkedIn', desc: 'Founder profile and direct contact', icon: 'linkedin', href: SOCIALS.linkedin, cta: 'View profile' },
  ],
} as const;

// ============================================================
//  PRE-SALE STAGES (for DB seeding + dashboard)
// ============================================================

export const PRESALE_STAGES = PHASES.map((p, i) => ({
  stage: i + 1,
  code: p.id,
  priceUsd: p.price,
  status: p.active ? 'active' : i < PHASES.findIndex((x) => x.active) ? 'closed' : 'upcoming',
}));
