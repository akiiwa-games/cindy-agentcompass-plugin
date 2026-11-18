# Real Cindy 0.1.140, plugin 0.4.2, 2026-11-18

A dated record: plugin 0.4.2 (engine vendored from Magpie `2ff86a0`, AgentCompass data `2844342`) on a real, signed-in Cindy, in a disposable Windows Sandbox guest that was closed afterwards.
It checks the one change of 0.4.2: a catalog row runs at every effort Cindy lists for it, and what a `roll` caller reads no longer tells it to name a model.
The operations' receipts, router outputs and live-catalog checks are in [acceptance.json](acceptance.json); every row of the live `tasks.models()` catalog is in [catalog.json](catalog.json)
(times are UTC; the account's name, address and ids are redacted). The kit is in [`test/real-cindy/`](../../test/real-cindy/README.md).

## Environment

- Official `cindy-0.1.140-win32-x64-global.exe` (published 2026-11-18), 222,500,624 bytes, SHA256 `76687f3f9566c6531f7bb93df90229072ee71606f8e0c437200ea47b8f6d5e5f`, equal to the digest the release publishes;
  Authenticode `Valid`, signer X.D. Network Inc. (DigiCert Trusted G4 chain). It ran only inside the guest (`/S /currentuser`, exit 0).
- Zero configuration before Cindy started: no `agentcompass`, `python`, `node`, `npm` or `git` on PATH and no `~/.agent-compass`, `~/.codex` or `~/.claude`.
- Signed in to a Cindy account (cloud mode) by the owner, by hand. No Codex or Claude sign-in was copied into the guest: every route ran on the Cindy AI gateway.
- Plugin 0.4.2 as committed (`bd61b10`), packed and installed by a Cindy agent with `ghost_forge` from a copy of `plugin/` in the guest; nothing under `plugin/` changed during the run.
  On the plugin page, Write access was set to Full access and the Working folder to the calling dialogue's own folder.

## The live catalog

`tasks.models()` answered `{models: [...]}` with 102 rows: 34 models on each of the `cc`, `codex` and `pi` harnesses, every row on `providerId` `xd`, 12 rows with fast mode.
Every row lists its efforts; 399 (row, effort) pairs in all. Efforts offered per row: low..max (21 rows), medium/high/max (21), low/medium/high (18), low..xhigh (15),
low/medium/high/max (15), minimal..max (6), minimal..xhigh (3), medium/high (3).

## Scenarios

For each started run the record asserts the contract, not the winner: the route is a row of the live catalog, `acceptedConfig` equals the route, the task input is the task plus the
return-channel contract, and `messages_complete` is true before the final message is taken. All of those held for both runs.

| # | Scenario | Result |
| --- | --- | --- |
| 1 | launched at an effort the shipped table does not list (caller profile, no classification) | route `cc` / `xd` / `openai/gpt-6.1-terra` at **medium**; `acceptedConfig` the same; completed; cleaned |
| 2 | ordinary routed task (read-only review), classified | classifier `xd/deepseek/deepseek-v4-flash`, `text_in_text_out`; route `pi` / `xd` / `openai/gpt-5.6-luna` at low; completed; cleaned |
| 3 | `no_route` | not produced: the real catalog routes every valid profile (below) |
| 4 | `split` (no launch), no leftovers | `split`, `task_count` "2", nothing started; afterwards the Cindy task list held no AgentCompass task |

- Scenario 1: the vendored data's codex table (the one the engine looks up for an OpenAI model) lists `gpt-6.1-terra` at high only, and its claude table does not list it; Cindy offers it at low..max.
  Plugin 0.4.1 narrowed every `gpt-6.1-terra` row to high. The plugin compares the created task's `resolvedConfig` with the route before it sends any input and refuses on a difference
  ("Created draft has different route/permissions/workdir"); the comparison passed. The plugin does not store the task object, so `resolvedConfig` itself is not in the record; the run's `acceptedConfig` is.
- Scenario 2: low is also outside the table for `gpt-5.6-luna`; the classified task demanded no category whose cell lacks low, so no data gap applied.
- Scenario 3: offline, on this catalog with the plugin's engine, 672 caller profiles (14 work kinds; none, visual, or visual plus GUI; every 0/3 combination of the four category demands; depth 3)
  all answered `native`. A `no_route` on real Cindy needs a catalog without the fully scored rows (`claude-sonnet-5-5`, `gpt-6.1-terra`, `gpt-6-luna`, ...), which this account does not offer.
  The `no_route` text and the excluded lines as a caller reads them are covered by the plugin's tests (a rule over every answer the tests build: no line tells the caller to name a model).
- Scenario 4: `stop` was not exercised: no run was live by then (1 and 2 had completed and were cleaned, the split started nothing). Stop and cancel were run on 0.1.135 and are unchanged.
- No line of any answer of the run tells the caller to name a model.

Spend: two classifications (scenarios 2 and 4), two worker tasks (scenarios 1 and 2, each a few seconds), and six turns of the default Cindy agent in the calling dialogues
(installing the two plugins, two catalog dumps, one warm-up, the two scenario prompts). After the run the account panel read "used $2 of $3"; no reading was taken before it.

## What the rule changes on this catalog

Engine before (plugin 0.4.1, Magpie `35a7aea`) and after (0.4.2, Magpie `2ff86a0`), both on the vendored data (`2844342`), one profile (`general_implementation`, depth 2, demand 1/2/1/1):

| Engine | Offered (row, effort) | Candidates | Dropped by table narrowing | Data-gap excluded | Routable |
| --- | --- | --- | --- | --- | --- |
| before | 399 | 351 | 48 | 282 | 69 |
| after | 399 | 399 | 0 | 306 | 93 |

- The 48 are low, medium, xhigh and max of `gpt-6-luna`, `gpt-6.1-terra`, `gpt-5.6-luna` and `claude-haiku-5-5` on all three harnesses. 24 of them now route (`gpt-6-luna`, `gpt-6.1-terra`);
  the other 24 take the data-gap path with the missing data named (`gpt-5.6-luna`: category cells without those efforts in the vendored data; `claude-haiku-5-5`: no `coding` value). No route that routed before stopped routing.
- No row was out for `not_dispatchable` before: each had at least one effort inside the table.
- 216 of the 306 data-gap exclusions have no Time/Task at all: 14 model names are scored only as estimates of a same-series row (`gemini-3.6-flash`, three `deepseek` promo/vision names, three `muse` names,
  `kimi-k2.8-preview`, `gpt-6.2-sol`, four `qwen` names, `glm-5.3-flashx`) and 5 have no row (`step-5-preview`, `hy3`, `hy4`, `hy4-flash`, `hy4-preview`).

## Coverage of this catalog by the reference data

Each offered (harness, model, effort), names resolved with the vendored resolver; "table" is the harness's `dispatch_efforts` table, which since 0.4.2 removes none of an offered effort.

| Data | Offered | Exact or alias row | Series estimate only | No row | Effort not in the harness table (of known) | No score at that effort (of known) |
| --- | --- | --- | --- | --- | --- | --- |
| vendored `2844342` | 399 | 183 | 171 | 45 | 171 | 69 |
| AgentCompass v0.7.0 | 399 | 198 | 156 | 45 | 176 | 63 |

- v0.7.0 adds a row for `gpt-6.2-sol` and fills some per-effort cells; it does not add the five unknown models or the 13 series-estimate names.
- The 2ff86a0 engine cannot load v0.7.0 data (schema `five-axis-scores/6`, category `divergence` renamed `creativity`), so the before/after table is on the vendored data only.

## Not verified

- `resolvedConfig` verbatim (see scenario 1); `stop` on 0.1.140; a `no_route` answer on real Cindy.
- A Codex or Claude sign-in configuration: only the Cindy AI gateway was used.
