import type { AgentDomainId } from '../orchestrator/agent-registry.js';
import { getAgentDomain } from '../orchestrator/agent-registry.js';
import { dispatchDomain, type DispatchedSignal, type NormalizedReport } from '../orchestrator/dispatch.js';

export interface ScoutPass {
  domain: AgentDomainId;
  runPass: () => Promise<NormalizedReport[]>;
}

export interface DispatchRosterOptions {
  scouts: ScoutPass[];
  isActive: (domain: string) => boolean;
  checkKeys: (domain: string) => { ready: boolean; statusMessage: string };
  guard: <T>(domain: string, run: () => Promise<T>) => Promise<T>;
  onHalt: (domain: string, statusMessage: string) => void;
}

/**
 * Run every registered scout through the shared dispatcher.
 * Channel name and key-guard policy come from the agent catalog, so a new
 * scout is one roster entry plus one catalog row.
 */
export async function dispatchScoutRoster(opts: DispatchRosterOptions): Promise<DispatchedSignal[]> {
  const dispatched: DispatchedSignal[] = [];
  for (const scout of opts.scouts) {
    const info = getAgentDomain(scout.domain);
    if (!info) {
      console.warn(`[DISPATCH] Scout "${scout.domain}" is not in the agent catalog. Skipping.`);
      continue;
    }
    const batch = await dispatchDomain({
      domain: info.id,
      channelName: info.channel,
      isActive: () => opts.isActive(info.id),
      runPass: () => opts.guard(info.id, () => scout.runPass()),
      keyReady: () =>
        info.enforceKeyGuard
          ? opts.checkKeys(info.id)
          : { ready: true, statusMessage: '' },
      onHalt: opts.onHalt,
    });
    dispatched.push(...batch);
  }
  return dispatched;
}
