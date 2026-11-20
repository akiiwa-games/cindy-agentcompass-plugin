# Real Cindy 0.1.143, plugin 0.6.0, 2026-11-20

A dated record: plugin 0.6.0 (engine vendored from Magpie `7549882`, the port of AgentCompass v0.7.3 `3f949be`) on a real, signed-in Cindy, in a disposable Windows Sandbox guest.
It checks 0.6.0 on the live catalog, the in-place upgrade from 0.5.0, one classified launch to completion and `stop`.
The operations' receipts, router outputs and live-catalog checks are in [acceptance.json](acceptance.json); every row of the live `tasks.models()` catalog is in [catalog.json](catalog.json)
(times are UTC; the account's name, address and ids are redacted). The kit is in [`test/real-cindy/`](../../test/real-cindy/README.md).

## Environment

- Official `cindy-0.1.143-win32-x64-global.exe` (published 2026-11-20), 223,026,288 bytes, SHA256 `07d5e8317d8928a109f85c46ec8200029feb1d0270a28d732d4befea0842aaad`, equal to the digest the release publishes;
  Authenticode `Valid`, signer X.D. Network Inc. (DigiCert Trusted G4 chain). It ran only inside the guest (`/S /currentuser`, exit 0).
- Zero configuration before Cindy started: no `agentcompass`, `python`, `node`, `npm` or `git` on PATH and no `~/.agent-compass`, `~/.codex` or `~/.claude`.
- Signed in to a Cindy account (cloud mode) by the owner, by hand. No Codex or Claude sign-in was copied into the guest: every route ran on the Cindy AI gateway (`providerId` `xd`).
  The plugin card's quick-text model follows the system utility model, `deepseek/deepseek-v4-flash`.
- Plugin 0.5.0 first (market `042ed497`), then 0.6.0 installed over it in place from the market copy `agentcompass/` at `2954ad69` (= `plugin/` at `7b93a2c` plus the market READMEs),
  each packed and installed by a Cindy agent with `ghost_forge` from a copy in the guest. The installed 0.6.0 package equals that tree file for file (sha256), plus Cindy's own `.cindy-trust.json`;
  its `ghost.json` says 0.6.0. On the plugin page Write access was set to Full access and the Working folder to the calling dialogue's own folder; both survived the upgrade.
  `config.json` was `{"engine":"builtin"}`.

## The live catalog

`tasks.models()` answered 102 rows: 34 models on each of the `cc`, `codex` and `pi` harnesses, every row on `providerId` `xd`, 12 rows with fast mode, 399 (row, effort) pairs.
They are the rows of the 0.1.140 catalog, field for field: no pair is new or gone. No row lacks efforts; none offers `none`, 9 offer `minimal`.

| Check (offline, on this catalog) | Result |
| --- | --- |
| AgentCompass v0.7.3 `audit/gateway_coverage.py` (catalog saved as `gateway-catalog/3`) | 399 of 399 covered, 0 known gaps, 0 ungated; with the saved Magpie catalog 1273 of 1314 gated pairs, 41 known gaps, 0 violations |
| 0.6.0 engine, every non-visual work kind at depth 2 and the 0.4.2 record profile | 399 of 399 routable |
| 0.6.0 engine, `visual_analysis` and `gui_control` | 330 routable; 27 out on models that take no image input, 42 on models whose image input has no cited source |
| 0.5.0 engine, same profiles | 111 routable (text profiles: 147), visual 108 |

Each row is fed to the engine as `route.mjs` feeds it (id `harness/providerId/model`, presets `[providerId]`, the row's efforts, the gateway account, no quota).

## Scenarios

For each started run the record asserts the contract, not the winner: the route is a row of the live catalog at an effort it lists, `acceptedConfig` equals the route, the task input is
the task plus the return-channel contract, and `messages_complete` is true before the final message is taken. All of those held for the three runs.

| # | Item of the plan | Result |
| --- | --- | --- |
| 1 | live catalog | 102 rows, 399 pairs, identical to 0.1.140; 399/399 covered and routable (table above) |
| 2 | one ordinary edit, classified (0.6.0) | classifier `xd/deepseek/deepseek-v4-flash`: `code_implementation`, depth 1, demand 0/1/0/0; route `codex` / `xd` / `openai/gpt-6.1-terra` at low; completed; cleaned |
| 3 | efforts outside low..ultra | no `none`; the 9 `minimal` pairs (`muse-ember`, `muse-spark-1.3`, `qwen3.8-omni-flash` on each harness) route under every profile; 0.5.0 left them out as data errors. Offline; no roll ranked one first |
| 4 | rows read by their provider | `deepseek/deepseek-v4-pro` and `deepseek/deepseek-v4-flash` (18 pairs) read as `deepseek-v4-pro-0813` and `deepseek-v4.1-flash-1017`, all routable; no provider-declared row without a row, no warning. Offline, not launched |
| 5 | a row with no efforts | not run: none in the catalog |
| 6 | a visual task | 330 routable, 27 + 42 out (table above). Offline, not launched |
| 7 | upgrade 0.5.0 → 0.6.0 | before: task A completed on 0.5.0 (`codex` / `gpt-6.1-terra` at low) and a `split` left a prepared receipt. After: the split text, 4 minutes after its classification, was a cache hit (`classifier_cached`, no new entry, version 5, prompt digest `41c24173ec9bdebe`) and routed again (attempts 1 → 2); task A answered `status` completed with `messages_complete` and `cleanup` cleaned; `config.json` unchanged |
| 8 | one launch to completion; `stop` | task B (item 2) completed and cleaned. Task C (`pi` / `openai/gpt-5.6-luna` at low) stopped right after `roll`: `stop` answered `failed`, `confirmed_terminal`; `status` failed with `messages_complete`; cleaned |
| 9 | a route Cindy refuses to create | not produced: every create succeeded; no `route-cooldowns.json` |
| 10 | close-out | the three tasks were archived by `cleanup`; the sidebar lists only the calling dialogue |

- Item 8: Cindy reports the stopped run as `failed`, as on 0.1.135. Its messages are the input and one message of role `error`, "Input was already settled", timestamped 55 ms before the stop
  call began (Cindy's log); the run's `completedAt` falls inside the stop call. So whether the cancel or Cindy's own delivery ended the run is not established; the plugin reported Cindy's state.
- Item 7: no cooldown file existed before or after the upgrade (no create or classification was refused), so only `config.json` was there to carry.
- The in-place upgrade asked for no approval in Cindy; the first installs did.

Spend: four classifications (three launches and one split; the split's second roll was a cache hit), three worker tasks (A, B, C, each a few seconds), and ten turns of the default Cindy
agent in the calling dialogue (two plugin installs, the upgrade, one catalog dump, six plugin calls). The Cindy AI balance read $1.32 before the run and $1.26 after it.

## Not verified

- Which effort Cindy runs for a row with no efforts, and its `""` launch: no such row on 0.1.143.
- A refused create and its cooldown on real Cindy; a `no_route` answer; a visual launch.
- That `stop` itself ended task C (above).
- A Codex or Claude sign-in configuration: only the Cindy AI gateway was used.
