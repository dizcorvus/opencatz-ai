import { Guild, ChannelType, CategoryChannel } from 'discord.js';
import { AGENT_DOMAINS, type DiscordLane } from '../../orchestrator/agent-registry.js';

export interface ChannelSetupResult {
  controlRoomId: string;
  auditOnDemandId: string;
  memeSolanaId: string;
  memeRobinhoodId: string;
  memeBaseId: string;
  memeEthId: string;
  memeInkId: string;
  lpSolanaId: string;
  lpRobinhoodId: string;
  nftEthId: string;
  nftBaseId: string;
  nftInkId: string;
  nftRobinhoodId: string;
  nftHyperEVMId: string;
  perpsId: string;
  predictionId: string;
  ctAlphaId: string;
}

export async function bootstrapDiscordChannels(guild: Guild): Promise<ChannelSetupResult> {
  console.log(`[DISCORD BOOTSTRAP] Checking & auto-creating OpenCatz categorized channels in guild: "${guild.name}"...`);

  // Helper to get or create a category
  const getOrCreateCategory = async (name: string, searchTerms: string[]): Promise<CategoryChannel> => {
    let category = guild.channels.cache.find(
      c => c.type === ChannelType.GuildCategory && searchTerms.some(t => c.name.toLowerCase().includes(t.toLowerCase()))
    ) as CategoryChannel | undefined;

    if (!category) {
      category = await guild.channels.create({
        name,
        type: ChannelType.GuildCategory,
      });
      console.log(`[DISCORD BOOTSTRAP] Created Category: "${name}"`);
    }
    return category;
  };

  // 1. Categories
  const catCommand = await getOrCreateCategory('🐾 OPENCATZ COMMAND CENTER', ['command center', 'opencatz']);
  const catMeme = await getOrCreateCategory('🚀 MEME COIN CALLS', ['meme coin', 'meme calls']);
  const catLp = await getOrCreateCategory('💧 LIQUIDITY & YIELD', ['liquidity', 'yield', 'lp']);
  const catNft = await getOrCreateCategory('🔮 NFT SNIPING & RADAR', ['nft sniping', 'nft radar', 'nft']);
  const catOracles = await getOrCreateCategory('🎯 ORACLES & DERIVATIVES', ['oracles', 'derivatives', 'prediction']);

  // Helper to get or create channel under category
  const getOrCreateChannel = async (categoryId: string, name: string, topic: string, legacyNames?: string[]) => {
    let channel = guild.channels.cache.find(
      c => c.type === ChannelType.GuildText && (c.name === name || (legacyNames && legacyNames.includes(c.name)))
    );

    if (!channel) {
      channel = await guild.channels.create({
        name,
        type: ChannelType.GuildText,
        parent: categoryId,
        topic,
      });
      console.log(`[DISCORD BOOTSTRAP] Auto-created Channel: #${name}`);
    } else if (channel.parentId !== categoryId) {
      try {
        if ('setParent' in channel && typeof (channel as any).setParent === 'function') {
          await (channel as any).setParent(categoryId);
        }
      } catch (e: any) {
        console.warn(`[DISCORD BOOTSTRAP] Could not move #${name} to category: ${e.message}`);
      }
    }
    return channel.id;
  };

  // Category 1: Command Center
  const controlRoomId = await getOrCreateChannel(
    catCommand.id,
    'opencatz-control-room',
    '⚙️ OpenCatz Core Command Hub - Chat with AI, wallet management, & 9-Lives risk configuration.'
  );

  const auditOnDemandId = await getOrCreateChannel(
    catCommand.id,
    'opencatz-audit',
    '🔎 On-Demand Token Audit Channel - Paste any Solana or EVM Contract Address (CA) here for instant 12-point audit!',
    ['audit-on-demand']
  );

  const laneParent: Record<DiscordLane, string> = {
    meme: catMeme.id,
    lp: catLp.id,
    nft: catNft.id,
    oracle: catOracles.id,
  };
  const scoutChannelIds: Partial<Record<string, string>> = {};
  for (const domain of AGENT_DOMAINS) {
    scoutChannelIds[domain.id] = await getOrCreateChannel(
      laneParent[domain.discordLane],
      domain.channel,
      domain.channelTopic,
      domain.legacyChannels
    );
  }

  console.log('[DISCORD BOOTSTRAP] All OpenCatz 5 categories & 17 channels are ready!');

  return {
    controlRoomId,
    auditOnDemandId,
    memeSolanaId: scoutChannelIds['meme-solana'] || '',
    memeRobinhoodId: scoutChannelIds['meme-robinhood'] || '',
    memeBaseId: scoutChannelIds['meme-base'] || '',
    memeEthId: scoutChannelIds['meme-eth'] || '',
    memeInkId: scoutChannelIds['meme-ink'] || '',
    lpSolanaId: scoutChannelIds['lp-solana'] || '',
    lpRobinhoodId: scoutChannelIds['lp-robinhood'] || '',
    nftEthId: scoutChannelIds['nft-eth'] || '',
    nftBaseId: scoutChannelIds['nft-base'] || '',
    nftInkId: scoutChannelIds['nft-ink'] || '',
    nftRobinhoodId: scoutChannelIds['nft-robinhood'] || '',
    nftHyperEVMId: scoutChannelIds['nft-hyperevm'] || '',
    perpsId: scoutChannelIds['perps'] || '',
    predictionId: scoutChannelIds['prediction'] || '',
    ctAlphaId: scoutChannelIds['ct-alpha'] || '',
  };
}
