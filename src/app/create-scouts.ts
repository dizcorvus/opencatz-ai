import type { AgentDomainId } from '../orchestrator/agent-registry.js';
import type { ScreeningAgent } from '../agents/shared/agent-contract.js';
import type { ScoutPass } from '../runtime/dispatch-scouts.js';
import { MeteoraDLMMAdapter } from '../adapters/meteora-dlmm-adapter.js';
import { OpenSeaAdapter } from '../adapters/opensea-adapter.js';
import { PolymarketAdapter } from '../adapters/polymarket-adapter.js';
import { HyperliquidAdapter } from '../adapters/hyperliquid-adapter.js';
import { CexRadarAdapter } from '../adapters/cex-radar-adapter.js';
import { SolanaScreeningAgent } from '../agents/meme-solana/solana-screening-agent.js';
import { RobinhoodScreeningAgent } from '../agents/meme-robinhood/robinhood-screening-agent.js';
import { BaseScreeningAgent } from '../agents/meme-base/base-screening-agent.js';
import { EthScreeningAgent } from '../agents/meme-eth/eth-screening-agent.js';
import { InkScreeningAgent } from '../agents/meme-ink/ink-screening-agent.js';
import { LPSolanaAgent } from '../agents/lp-solana/lp-solana-agent.js';
import { LPRobinhoodAgent } from '../agents/lp-robinhood/lp-robinhood-agent.js';
import { NFTEthAgent } from '../agents/nft-eth/nft-eth-agent.js';
import { NFTBaseAgent } from '../agents/nft-base/nft-base-agent.js';
import { NFTInkAgent } from '../agents/nft-ink/nft-ink-agent.js';
import { NFTRobinhoodAgent } from '../agents/nft-robinhood/nft-robinhood-agent.js';
import { NFTHyperEVMAgent } from '../agents/nft-hyperevm/nft-hyperevm-agent.js';
import { PolymarketAgent } from '../agents/prediction/polymarket-agent.js';
import { PerpsScreeningAgent } from '../agents/perps/perps-screening-agent.js';
import { CTAlphaAgent } from '../agents/ct-alpha/ct-alpha-agent.js';

export interface ScoutRoster {
  passes: ScoutPass[];
  factories: Partial<Record<AgentDomainId, () => ScreeningAgent>>;
  meteoraAdapter: MeteoraDLMMAdapter;
}

/**
 * Build the 15 specialist scouts once. Pass order matches the historical
 * screening cycle so cross-agent veto timing stays the same.
 * On-demand passes (Discord, TUI) receive the same instances via factories.
 */
export function createScoutRoster(
  savedScreeningConfigs: Record<string, Record<string, unknown>>
): ScoutRoster {
  const meteoraAdapter = new MeteoraDLMMAdapter();
  const openseaAdapter = new OpenSeaAdapter();
  const polymarketAdapter = new PolymarketAdapter();

  const solana = new SolanaScreeningAgent(savedScreeningConfigs['meme-solana'] as never);
  const robinhood = new RobinhoodScreeningAgent(savedScreeningConfigs['meme-robinhood'] as never);
  const base = new BaseScreeningAgent(savedScreeningConfigs['meme-base'] as never);
  const eth = new EthScreeningAgent(savedScreeningConfigs['meme-eth'] as never);
  const ink = new InkScreeningAgent(savedScreeningConfigs['meme-ink'] as never);
  const lpSolana = new LPSolanaAgent(meteoraAdapter);
  const lpRobinhood = new LPRobinhoodAgent();
  const nftEth = new NFTEthAgent(openseaAdapter);
  const nftBase = new NFTBaseAgent(openseaAdapter);
  const nftInk = new NFTInkAgent(openseaAdapter);
  const nftRobinhood = new NFTRobinhoodAgent(openseaAdapter);
  const nftHyper = new NFTHyperEVMAgent(openseaAdapter);
  const prediction = new PolymarketAgent(polymarketAdapter, { emitCalls: true });
  const perps = new PerpsScreeningAgent(new HyperliquidAdapter(), undefined, new CexRadarAdapter());
  const ctAlpha = new CTAlphaAgent(undefined, { emitCalls: true });

  const passes: ScoutPass[] = [
    { domain: 'meme-solana', runPass: () => solana.runScreeningPass() },
    { domain: 'meme-robinhood', runPass: () => robinhood.runScreeningPass() },
    { domain: 'meme-base', runPass: () => base.runScreeningPass() },
    { domain: 'meme-eth', runPass: () => eth.runScreeningPass() },
    { domain: 'meme-ink', runPass: () => ink.runScreeningPass() },
    { domain: 'nft-eth', runPass: () => nftEth.runScreeningPass() },
    { domain: 'nft-base', runPass: () => nftBase.runScreeningPass() },
    { domain: 'nft-ink', runPass: () => nftInk.runScreeningPass() },
    { domain: 'nft-robinhood', runPass: () => nftRobinhood.runScreeningPass() },
    { domain: 'nft-hyperevm', runPass: () => nftHyper.runScreeningPass() },
    { domain: 'prediction', runPass: () => prediction.runScreeningPass() },
    { domain: 'perps', runPass: () => perps.runScreeningPass() },
    { domain: 'ct-alpha', runPass: () => ctAlpha.runScreeningPass() },
    { domain: 'lp-solana', runPass: () => lpSolana.runScreeningPass() },
    { domain: 'lp-robinhood', runPass: () => lpRobinhood.runScreeningPass() },
  ];

  const factories: ScoutRoster['factories'] = {
    'meme-solana': () => solana,
    'meme-robinhood': () => robinhood,
    'meme-base': () => base,
    'meme-eth': () => eth,
    'meme-ink': () => ink,
    'lp-solana': () => lpSolana,
    'lp-robinhood': () => lpRobinhood,
    'nft-eth': () => nftEth,
    'nft-base': () => nftBase,
    'nft-ink': () => nftInk,
    'nft-robinhood': () => nftRobinhood,
    'nft-hyperevm': () => nftHyper,
    prediction: () => prediction,
    perps: () => perps,
    'ct-alpha': () => ctAlpha,
  };

  return { passes, factories, meteoraAdapter };
}
