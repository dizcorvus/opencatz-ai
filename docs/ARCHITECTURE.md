# OpenCatz AI architecture

OpenCatz is one Node.js process. Fifteen specialist scouts screen markets, a consensus gate decides what gets posted, and Discord, Telegram, the terminal, and a small HTTP API are surfaces on top of the same hub.

This page is the contributor map. The product overview stays in the [README](../README.md).

## What to edit when you add a chain

The agent catalog in `src/orchestrator/agent-registry.ts` is the single identity for a scout. Channel name, Discord lane, call-card domain, execution kind, wallet-tracking chain, and API-key policy all live on that row.

These readers use the catalog. They do not keep their own copy of the fifteen channels:

| Reader | What it takes from the catalog |
| :--- | :--- |
| `src/runtime/dispatch-scouts.ts` | Channel name and whether the API-key guard applies |
| `src/index.ts` | Auto-execute kind, journal chain, wallet tracking |
| `src/discord/setup/channel-bootstrap.ts` | Channel name, topic, category lane, legacy names |
| `src/telegram/telegram-service.ts` | Forum topics and DexScreener chain slug |
| `src/discord/handlers/command-handlers.ts` | `/screening` channel-to-scout map |
| `src/discord/handlers/interaction-handler.ts` | Which channels count as OpenCatz channels |

Scout classes are still one file per market. Wiring them into the process happens in `src/app/create-scouts.ts`. The list there is the run order for the five-minute cycle. On-demand passes from Discord and the terminal receive the same instances.

## Process shape

```
surfaces (Discord, Telegram, TUI, HTTP)
        │
        ▼
   OpenCatzHub  ← agent catalog
        │
        ▼
 create-scouts roster
        │
        ▼
 dispatch-scouts → consensus gate → notifier
        │
        ▼
 adapters (GMGN, OpenSea, Meteora, Krystal, Hyperliquid, Polymarket)
```

`src/index.ts` starts the process: environment, Discord login, Telegram polling, the price-alert timer, the screening timer, and the HTTP server. It should not grow a new copy of the scout list.

## Rules that stay true

- External API failures return `null` or `[]`. A timeout must not crash the loop or invent a signal.
- Screening work is deterministic TypeScript. LLM calls stay on chat, audits, and strategy explanation.
- Operator-facing text is English.
- `DRY_RUN=true` is the default safe mode for local development.
- Strategies in `strategies/*.mjs` are the behavior plugin. `.agents/skills/*/SKILL.md` is indexed by name and description in the system prompt. The full markdown stays on disk so chat does not pay for it on every turn.

## Still split on purpose

These are real, and a later change should fold them rather than grow a third copy:

- Meme and NFT scout classes repeat the same loop with a different chain profile.
- Each scout constructs its own `StrategyEngine`. Activation is stored in `strategies/.active.json`, so the engines still see the same file.
- `RiskManager` (inside the hub) and `RiskEngineV2` (kill switch) both look at drawdown. Auto-execute consults both before it sends an order.
- State is one JSON document in `database/opencatz_state.json`.

## Add a scout

1. Add one `AgentDomainInfo` row: id, channel, `callDomain`, `discordLane`, `execution`, and `enforceKeyGuard`.
2. Implement `ScreeningAgent` and register the instance in `createScoutRoster`, both in `passes` and in `factories`.
3. Point the call-card payload `domain` at the catalog `callDomain`.
4. Add a focused test. Do not paste the channel name into Discord, Telegram, or `index.ts`.
