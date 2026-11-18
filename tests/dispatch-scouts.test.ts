import { describe, expect, it } from 'vitest';
import { dispatchScoutRoster } from '../src/runtime/dispatch-scouts.js';

describe('dispatchScoutRoster', () => {
  it('posts on the catalog channel and skips inactive scouts', async () => {
    const ran: string[] = [];
    const halted: string[] = [];
    const out = await dispatchScoutRoster({
      scouts: [
        {
          domain: 'meme-solana',
          runPass: async () => {
            ran.push('meme-solana');
            return [{ passed: true, signal: { ok: true }, reason: 'liquidity', payload: { symbol: 'CAT' } as never }];
          },
        },
        {
          domain: 'meme-base',
          runPass: async () => {
            ran.push('meme-base');
            return [];
          },
        },
      ],
      isActive: (domain) => domain === 'meme-solana',
      checkKeys: () => ({ ready: true, statusMessage: '' }),
      guard: (_domain, run) => run(),
      onHalt: (domain) => halted.push(domain),
    });

    expect(ran).toEqual(['meme-solana']);
    expect(halted).toEqual([]);
    expect(out).toEqual([
      { channelName: 'call-meme-solana', rawReason: 'liquidity', payload: { symbol: 'CAT' } },
    ]);
  });

  it('does not ask the key guard for LP scouts', async () => {
    let checks = 0;
    await dispatchScoutRoster({
      scouts: [{ domain: 'lp-solana', runPass: async () => [] }],
      isActive: () => true,
      checkKeys: () => {
        checks += 1;
        return { ready: false, statusMessage: 'missing' };
      },
      guard: (_domain, run) => run(),
      onHalt: () => {},
    });
    expect(checks).toBe(0);
  });

  it('halts a scout whose required keys are missing', async () => {
    const halted: string[] = [];
    const out = await dispatchScoutRoster({
      scouts: [{ domain: 'ct-alpha', runPass: async () => [{ passed: true, signal: {}, reason: 'x', payload: {} as never }] }],
      isActive: () => true,
      checkKeys: () => ({ ready: false, statusMessage: 'TWEX_API_KEY missing' }),
      guard: (_domain, run) => run(),
      onHalt: (domain, message) => halted.push(`${domain}:${message}`),
    });
    expect(out).toEqual([]);
    expect(halted).toEqual(['ct-alpha:TWEX_API_KEY missing']);
  });
});
