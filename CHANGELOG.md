# Changelog

## 0.4.2

- **A catalog row runs at every effort Cindy lists for it.** The engine used to intersect a row's `efforts` with the launch table shipped in its data (`dispatch_efforts`): a row
  whose efforts the table did not list at all was out of automatic routing ("not in dispatch_efforts"), so `roll` could answer `blocked` for a route Cindy can run, and a row the
  table listed narrowly was cut down to it (on Cindy 0.1.135, 12 rows offering low to max: gpt-5.6-luna, gpt-6-luna, gpt-6.1-terra and claude-haiku-5-5 on `cc`, `codex` and `pi`
  were routed at high only). Cindy launches the task, so its list is the authority; the table, a record of what was verified when the data was released, removes none of it.
  An offered effort the shipped data has no score for (no Time/Task, or no score in a demanded category, at that effort) leaves automatic routing with a `data error:` that names
  the missing data. Engine re-vendored at Magpie `2ff86a0` (0.2.2), which removes the `not_dispatchable` flag; the data is unchanged (AgentCompass `2844342`).
- The `no_route` answer no longer says that naming a model dispatches it: `roll` takes only `task` and `profile`. It says to do the task in the current session, or to make
  another model available in Cindy and roll again. The engine's lines in `decision.excluded` and `decision.warnings` keep their reason and the missing data but no longer end
  with "name the model to dispatch it" (the engine's own wording is unchanged; only what a `roll` caller reads).
- The real-Cindy kit keeps the live catalog: `test/real-cindy/build-record.mjs` writes every `tasks.models()` row to `catalog.json` beside the record and refuses to build
  without it. `test/real-cindy/catalog-probe/` is the minimal plugin that writes that file (`tasks.models()` answers `{models: [...]}`).
- Run on real Cindy 0.1.140, signed in: [docs/real-cindy-0.1.140-plugin-0.4.2/](docs/real-cindy-0.1.140-plugin-0.4.2/README.md). A task launched at `gpt-6.1-terra` medium, an
  effort the shipped table does not list; on the 102-row catalog every one of the 399 offered (row, effort) pairs is a candidate (0.4.1: 351), 24 more route.

## 0.4.1

- The plugin no longer reads Cindy's `owners/*/ghost-errand-prefs.json` (Cindy's private app data), for any owner. A model changed on the plugin card is picked up by the next
  classification once the cached answer (10 minutes by default) or a classifier cooldown (at most 5 minutes) has run out. A cooldown still ends at once when the declared
  `oneshotModel` or the catalog changes.
- The engine is re-vendored at Magpie `35a7aea` (0.2.1, AgentCompass `2844342`): a `needs_visual` task requires image input at every `tool_operation` level.
- **Removed: quota gating and quota-driven fast mode.** The plugin no longer reads the local Codex session log (`$CODEX_HOME`, `~/.codex`, Cindy's `codex-home`) or keeps `quota-state.json`, and it
  attaches no quota to any connection. A quota reading belongs to the account it was read from, and the catalog cannot tell the user's own Codex sign-in from the Cindy gateway (it gives only a `providerId`
  per row); on signed-in Cindy 0.1.135 the reading had been attached to the gateway, so the user's Codex plan appeared on every decision, including routes that spend gateway credit. Every row now runs on the
  engine's built-in unmetered gateway account and is ranked by capability fit; `decision` lists no `quota` or `accounts`, and fast mode is never chosen (`wants_fast` stays in the profile and the decision).
  The plugin reads nothing under Cindy's own data directory and nothing under a Codex home. Quota gating returns when Cindy offers connection kind and quota through its plugin API.

## 0.4.0

AgentCompass v0.6.0 engine (Magpie `ac494f3`) and the quick-text classifier. Run on real Cindy 0.1.135:
[docs/real-cindy-0.1.135-plugin-0.4.0/](docs/real-cindy-0.1.135-plugin-0.4.0/README.md).
