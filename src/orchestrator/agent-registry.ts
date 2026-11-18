import type { CallDomain } from '../agents/shared/agent-contract.js';

export type AgentDomainId =
  | 'meme-solana'
  | 'meme-robinhood'
  | 'meme-base'
  | 'meme-eth'
  | 'meme-ink'
  | 'lp-solana'
  | 'lp-robinhood'
  | 'nft-eth'
  | 'nft-base'
  | 'nft-ink'
  | 'nft-robinhood'
  | 'nft-hyperevm'
  | 'perps'
  | 'prediction'
  | 'ct-alpha';

export type AgentCategory = 'MEME' | 'LP' | 'PERPS' | 'NFT' | 'PREDICTION' | 'CT_ALPHA';

export type DiscordLane = 'meme' | 'lp' | 'nft' | 'oracle';

export type ExecutionKind = 'none' | 'solana-spot' | 'evm-spot' | 'perps-sim' | 'prediction-sim';

export type TrackChain = 'sol' | 'robinhood' | 'base' | 'eth' | 'ink';

export type EvmExecChain = 'base' | 'eth' | 'ink' | 'robinhood';

export interface AgentDomainInfo {
  id: AgentDomainId;
  displayName: string;
  name: string;
  /** Short label used by /screening replies. */
  screeningLabel: string;
  channel: string;
  /** Previous channel names that must still resolve to this scout. */
  legacyChannels?: string[];
  channelTopic: string;
  discordLane: DiscordLane;
  /** Call-card domain this scout emits. One vocabulary, stored on the catalog. */
  callDomain: CallDomain;
  aliases: string[];
  requiredKeys: string[];
  category: AgentCategory;
  /**
   * When false, the screening loop does not consult the API key guard.
   * LP scouts run without a dedicated vendor key.
   */
  enforceKeyGuard: boolean;
  execution: ExecutionKind;
  evmChain?: EvmExecChain;
  /** Wallet-tracker chain for token calls. */
  trackChain?: TrackChain;
  /** Register the call symbol as an NFT collection slug. */
  trackNftCollection?: boolean;
  /** DexScreener path segment for Telegram chart links. */
  dexChain?: string;
}

export const CONTROL_CHANNELS = [
  'opencatz-control-room',
  'opencat-control-room',
  'opencatz-audit',
  'opencat-audit',
  'audit-on-demand',
  'opencatz-logs',
  'opencat-logs',
  'opencatz-journal',
  'opencat-journal',
] as const;

export const AGENT_DOMAINS: AgentDomainInfo[] = [
  {
    id: 'meme-solana',
    displayName: 'MEME-SOLANA',
    name: 'Solana DEX Meme Screening',
    screeningLabel: 'Solana Meme Agent',
    channel: 'call-meme-solana',
    channelTopic: 'High-confidence Solana DEX signal calls (Pump.fun, Raydium, Meteora)',
    discordLane: 'meme',
    callDomain: 'MEME_SOLANA',
    aliases: ['solana', 'solana-meme', 'sol'],
    requiredKeys: ['AI_API_KEY'],
    category: 'MEME',
    enforceKeyGuard: true,
    execution: 'solana-spot',
    trackChain: 'sol',
    dexChain: 'solana',
  },
  {
    id: 'meme-robinhood',
    displayName: 'MEME-ROBINHOOD',
    name: 'Robinhood Chain Meme Screening',
    screeningLabel: 'Robinhood Chain Meme Agent',
    channel: 'call-meme-robinhood',
    channelTopic: 'High-confidence Robinhood Chain meme signal calls (GMGN + GoPlus)',
    discordLane: 'meme',
    callDomain: 'MEME_EVM',
    aliases: ['robinhood', 'rh', 'rh-meme'],
    requiredKeys: ['AI_API_KEY'],
    category: 'MEME',
    enforceKeyGuard: true,
    execution: 'evm-spot',
    evmChain: 'robinhood',
    trackChain: 'robinhood',
    dexChain: 'robinhood',
  },
  {
    id: 'meme-base',
    displayName: 'MEME-BASE',
    name: 'Base L2 Meme Screening',
    screeningLabel: 'Base L2 Meme Agent',
    channel: 'call-meme-base',
    channelTopic: 'High-confidence Base L2 meme signal calls (GMGN + GoPlus Security)',
    discordLane: 'meme',
    callDomain: 'MEME_EVM',
    aliases: ['base', 'base-meme'],
    requiredKeys: ['AI_API_KEY'],
    category: 'MEME',
    enforceKeyGuard: true,
    execution: 'evm-spot',
    evmChain: 'base',
    trackChain: 'base',
    dexChain: 'base',
  },
  {
    id: 'meme-eth',
    displayName: 'MEME-ETH',
    name: 'Ethereum Mainnet Meme Screening',
    screeningLabel: 'Ethereum Meme Agent',
    channel: 'call-meme-eth',
    channelTopic: 'High-confidence Ethereum mainnet meme signal calls (Uniswap + GoPlus)',
    discordLane: 'meme',
    callDomain: 'MEME_EVM',
    aliases: ['eth', 'ethereum', 'eth-meme', 'call-meme-ethereum'],
    requiredKeys: ['AI_API_KEY'],
    category: 'MEME',
    enforceKeyGuard: true,
    execution: 'evm-spot',
    evmChain: 'eth',
    trackChain: 'eth',
    dexChain: 'ethereum',
  },
  {
    id: 'meme-ink',
    displayName: 'MEME-INK',
    name: 'Ink Chain (Kraken L2) Meme Screening',
    screeningLabel: 'Ink Chain Meme Agent',
    channel: 'call-meme-ink',
    channelTopic: 'High-confidence Ink Chain (Kraken L2) meme signal calls (DexScreener + GoPlus)',
    discordLane: 'meme',
    callDomain: 'MEME_EVM',
    aliases: ['ink', 'ink-chain', 'ink-meme', 'kraken-ink', 'call-meme-ink'],
    requiredKeys: ['AI_API_KEY'],
    category: 'MEME',
    enforceKeyGuard: true,
    execution: 'evm-spot',
    evmChain: 'ink',
    trackChain: 'ink',
    dexChain: 'ink',
  },
  {
    id: 'lp-solana',
    displayName: 'LP-SOLANA',
    name: 'Solana Concentrated Liquidity Velocity (Meteora)',
    screeningLabel: 'Solana LP Velocity Agent',
    channel: 'call-lp-solana',
    channelTopic: 'High-yield Solana concentrated liquidity calls (Meteora DLMM)',
    discordLane: 'lp',
    callDomain: 'LP_METEORA',
    aliases: ['meteora', 'solana-lp'],
    requiredKeys: ['AI_API_KEY'],
    category: 'LP',
    enforceKeyGuard: false,
    execution: 'none',
  },
  {
    id: 'lp-robinhood',
    displayName: 'LP-ROBINHOOD',
    name: 'Robinhood Chain Concentrated Liquidity Velocity (Uniswap)',
    screeningLabel: 'Robinhood LP Velocity Agent',
    channel: 'call-lp-robinhood',
    channelTopic: 'High-yield Robinhood Chain concentrated liquidity calls (Uniswap V3)',
    discordLane: 'lp',
    callDomain: 'LP_ROBINHOOD',
    aliases: ['uniswap', 'evm-lp', 'lp-evm'],
    requiredKeys: ['AI_API_KEY'],
    category: 'LP',
    enforceKeyGuard: false,
    execution: 'none',
    trackChain: 'robinhood',
  },
  {
    id: 'nft-eth',
    displayName: 'NFT-ETH',
    name: '💎 Ethereum Bluechip & Floor Surge Sniper (OpenSea)',
    screeningLabel: '💎 Ethereum NFT Sniper',
    channel: 'call-nft-eth',
    legacyChannels: ['call-nft-sniping'],
    channelTopic: 'Ethereum bluechip NFT floor surges and whale sweeping alerts (OpenSea)',
    discordLane: 'nft',
    callDomain: 'NFT',
    aliases: ['nft', 'nft-ethereum', 'opensea', 'nft-sniper', 'call-nft-eth', 'call-nft-sniping'],
    requiredKeys: ['OPENSEA_API_KEY', 'AI_API_KEY'],
    category: 'NFT',
    enforceKeyGuard: true,
    execution: 'none',
    trackNftCollection: true,
  },
  {
    id: 'nft-base',
    displayName: 'NFT-BASE',
    name: '🔵 Base L2 Creator Drops & Trending Mints',
    screeningLabel: '🔵 Base L2 NFT Sniper',
    channel: 'call-nft-base',
    channelTopic: 'Base L2 creator drops, trending mints, and Zora/OpenSea NFT signals',
    discordLane: 'nft',
    callDomain: 'NFT',
    aliases: ['base-nft', 'zora-nft', 'call-nft-base'],
    requiredKeys: ['OPENSEA_API_KEY', 'AI_API_KEY'],
    category: 'NFT',
    enforceKeyGuard: true,
    execution: 'none',
    trackNftCollection: true,
  },
  {
    id: 'nft-ink',
    displayName: 'NFT-INK',
    name: '🐙 Ink Chain (Kraken L2) NFT Radar & Trending Mints',
    screeningLabel: '🐙 Ink Chain NFT Radar',
    channel: 'call-nft-ink',
    channelTopic: 'Ink Chain (Kraken L2) NFT radar and trending mints (OpenSea)',
    discordLane: 'nft',
    callDomain: 'NFT',
    aliases: ['ink-nft', 'kraken-nft', 'call-nft-ink'],
    requiredKeys: ['OPENSEA_API_KEY', 'AI_API_KEY'],
    category: 'NFT',
    enforceKeyGuard: true,
    execution: 'none',
    trackNftCollection: true,
  },
  {
    id: 'nft-robinhood',
    displayName: 'NFT-ROBINHOOD',
    name: '👑 Robinhood Chain NFT Radar (OpenSea)',
    screeningLabel: '👑 Robinhood NFT Sniper',
    channel: 'call-nft-robinhood',
    channelTopic: 'Robinhood Chain NFT momentum and floor radar (OpenSea)',
    discordLane: 'nft',
    callDomain: 'NFT',
    aliases: ['rh-nft', 'robinhood-nft', 'call-nft-robinhood'],
    requiredKeys: ['OPENSEA_API_KEY', 'AI_API_KEY'],
    category: 'NFT',
    enforceKeyGuard: true,
    execution: 'none',
    trackNftCollection: true,
  },
  {
    id: 'nft-hyperevm',
    displayName: 'NFT-HYPEREVM',
    name: '⚡ Hyperliquid HyperEVM L1 NFT Radar',
    screeningLabel: '⚡ HyperEVM L1 NFT Radar',
    channel: 'call-nft-hyperevm',
    channelTopic: 'Hyperliquid HyperEVM L1 native NFT collections and floor radar (OpenSea)',
    discordLane: 'nft',
    callDomain: 'NFT',
    aliases: ['hyper-nft', 'hyperevm-nft', 'hyperliquid-nft', 'call-nft-hyperevm'],
    requiredKeys: ['OPENSEA_API_KEY', 'AI_API_KEY'],
    category: 'NFT',
    enforceKeyGuard: true,
    execution: 'none',
    trackNftCollection: true,
  },
  {
    id: 'perps',
    displayName: 'WHALE-TRACKING',
    name: 'Smart Trader & Whale Positioning Tracking (Hyperliquid)',
    screeningLabel: 'Whale Tracking Agent',
    channel: 'call-whale-tracking',
    channelTopic: 'Smart trader and whale positioning tracking (Hyperliquid: BTC, ETH, SOL)',
    discordLane: 'oracle',
    callDomain: 'WHALE',
    aliases: ['perpetual', 'hyperliquid', 'perps-futures', 'futures', 'whale', 'smartmoney', 'smart-money'],
    requiredKeys: ['AI_API_KEY'],
    category: 'PERPS',
    enforceKeyGuard: true,
    execution: 'perps-sim',
  },
  {
    id: 'prediction',
    displayName: 'PREDICTION-MARKETS',
    name: 'Polymarket Prediction Market Arbitrage',
    screeningLabel: 'Polymarket Prediction Agent',
    channel: 'call-prediction-markets',
    channelTopic: 'Polymarket prediction market arbitrage, odds mispricing, and whale bet signals',
    discordLane: 'oracle',
    callDomain: 'PREDICTION',
    aliases: ['polymarket', 'poly', 'prediction-market'],
    requiredKeys: ['AI_API_KEY'],
    category: 'PREDICTION',
    enforceKeyGuard: true,
    execution: 'prediction-sim',
  },
  {
    id: 'ct-alpha',
    displayName: 'CT-ALPHA',
    name: 'Smart CT & AI Narrative Intelligence',
    screeningLabel: 'Smart CT & AI Alpha Agent',
    channel: 'call-ct-alpha',
    channelTopic: 'Smart Crypto Twitter (CT) and AI alpha: airdrop threads, agent launches, and smart money calls',
    discordLane: 'oracle',
    callDomain: 'CT_ALPHA',
    aliases: ['twitter', 'ct', 'ctalpha'],
    requiredKeys: ['TWEX_API_KEY', 'AI_API_KEY'],
    category: 'CT_ALPHA',
    enforceKeyGuard: true,
    execution: 'none',
  },
];

function canonicalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[_\s]+/g, '-')
    .replace(/^call-/, '')
    .replace(/-token$/, '');
}

export function getAgentDomain(idOrAlias: string): AgentDomainInfo | undefined {
  const raw = idOrAlias.toLowerCase();
  const key = canonicalize(idOrAlias);
  return AGENT_DOMAINS.find(
    (d) =>
      d.id === key ||
      d.aliases.some((a) => a === key) ||
      d.channel === raw ||
      (d.legacyChannels ?? []).includes(raw)
  );
}

export function normalizeDomainKey(idOrAlias: string): string {
  return getAgentDomain(idOrAlias)?.id ?? canonicalize(idOrAlias);
}

export function domainForChannel(channelName: string): AgentDomainInfo | undefined {
  const name = channelName.toLowerCase();
  return AGENT_DOMAINS.find((d) => d.channel === name || (d.legacyChannels ?? []).includes(name));
}

/** Forum topics and Discord call channels, control room and audit first. */
export function surfaceChannels(): string[] {
  return ['opencatz-control-room', 'audit-on-demand', ...AGENT_DOMAINS.map((d) => d.channel)];
}

export function isKnownOperatorChannel(channelName: string): boolean {
  const name = channelName.toLowerCase();
  if ((CONTROL_CHANNELS as readonly string[]).includes(name)) return true;
  return domainForChannel(name) !== undefined;
}

/** Journal chain label for an auto-executed scout. */
export function executionChainName(domainId: string): string {
  const domain = getAgentDomain(domainId);
  if (!domain) return 'unknown';
  if (domain.trackChain === 'sol') return 'solana';
  if (domain.trackChain) return domain.trackChain;
  if (domain.id === 'perps') return 'hyperliquid';
  if (domain.id === 'prediction') return 'polymarket';
  return domain.id;
}
