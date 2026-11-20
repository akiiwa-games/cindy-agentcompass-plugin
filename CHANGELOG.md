# Changelog

## 0.6.0

- **The engine of AgentCompass v0.7.3.** Re-vendored at Magpie `7549882` (0.4.0), which ports AgentCompass v0.7.3 (`3f949be`): the reference data of that
  release (a value at every effort a gateway offers, or a declared known gap, and which row a served name is), efforts `none` to `ultra`, a capability read at
  the row's effort, the user-score rules of v0.7.1 and v0.7.2, and the named-model rule of v0.7.3. `plugin/engine/released-names.mjs` is new (vendored like
  the rest). The classifier prompt, the profile schema and `classifier-cases.json` are byte for byte those of v0.7.0, so the `roll` profile, the score cache
  (version 5) and the classifier cases do not change; the case file is now pinned to v0.7.3.
- **A named model** (`routeTask`'s `constraintModel`, used by engine callers; `roll` takes none). A bare name names the model on every row of the catalog; a
  name with a prefix names only the rows the prefix names (the spelling as typed, or the model on that harness or Cindy `providerId`) and is refused when none
  of them can run, never moved to another row; a prefix that names no row is dropped. A route Cindy recently refused now stays in the pool marked unavailable
  instead of being left out, so a model named on that route alone is refused rather than moved; with nothing named the outcome is as before. A malformed name
  answers `invalid_model_pin`, and so does a value that is not text, `0` and `false` included (0.5.0 read those as no name and routed automatically);
  only an absent value, `null` or `""` names nothing.
- **A model name reads the row its provider serves** (AgentCompass v0.7.2 `provider_names`). A harness row `<provider>/<model>` is served by `<provider>`: a
  name its maker moved to a newer dated snapshot reads as that snapshot, so `deepseek/deepseek-v4-pro` is scored as `deepseek-v4-pro-0813` and
  `deepseek/deepseek-v4-flash` as `deepseek-v4.1-flash-1017`, the weights DeepSeek serves under those names. A row on a provider that declares the name with no
  row (retired there, or served as other weights) is its own model with no scores: it leaves automatic routing with the reason in `decision.warnings`, and a
  route that names it still launches. No such row is in Cindy's live catalog of 0.1.140.
- **A catalog row that lists no efforts is one candidate at `default`, launched with `""`.** Cindy accepts a task on a row with `efforts: []` only with effort
  `""`; earlier versions offered such a row at efforts the engine read from a provider family it inferred from the model's name (a Pi row of `openai-codex/gpt-6.1-sol` at
  Codex's `ultra`, a Pi `deepseek/*` row at every timed effort) and launched each of them with `""`. Now it is scored once, where the data reads `default`, and
  every row is the engine's on its own harness. No row of the saved catalogs (0.1.121: 11 rows, 0.1.140: 102) lists no efforts.
- **No interface change.** `ghost.json` and its locales change only the engine version named in the `profile` description and the manifest version.
- **State written by 0.5.0** is read as it is: the score cache keys on the unchanged prompt digest, receipts are records, cooldowns key on the catalog's own
  route (harness, provider, model id), and `config.json`, `router.json` and `account-map.json` name no model. The plugin keeps no user choice keyed by a model
  name and reads no local user-score table.
- **A family name's warning** no longer says the name is scored as an estimate of its series' row: such a name has no scores (the engine already routed it so).
- Measured on the 102-row catalog of the real Cindy 0.1.140 run (399 offered pairs, every one a candidate): with the profile of that record, all 399 route
  automatically (0.5.0: 111), and all 399 are covered by the v0.7.3 data (that of v0.7.2), as AgentCompass's release check finds. The 18 `deepseek-v4-pro` and
  `deepseek-v4-flash` pairs (3 efforts on each harness) that an earlier draft of this release scored as other weights now read the snapshots their names
  serve. With a visual or GUI profile 330 route (321 before the names were read by provider: the 9 `deepseek-v4-flash` pairs now read
  `deepseek-v4.1-flash-1017`, which takes image input): 27 pairs are on models that take no image input and 42 on models whose image input has no cited source.
- Run on real Cindy 0.1.143, signed in: [docs/real-cindy-0.1.143-plugin-0.6.0/](docs/real-cindy-0.1.143-plugin-0.6.0/README.md). Its live catalog is the 0.1.140 one row for row
  (399 pairs, all covered and routable). Upgraded in place from 0.5.0: a prepared receipt routed again on a cached classification, a completed one answered `status` and
  `cleanup` as recorded. A classified edit launched on `codex` / `gpt-6.1-terra` at low and completed; `stop` ran on a second task.

## 0.5.0

- **The engine of AgentCompass v0.7.0.** Re-vendored at Magpie `c27dd73` (0.3.0), which ports AgentCompass v0.7.0 (`7827cdb`): the reference data, scores and
  launch table of that release, the four categories `creativity`, `coding`, `aesthetics`, `tool_operation`, and the level-3 user-score conversion. The classifier
  cases move with it (`classifier-cases.json` of v0.7.0, version 2026-11-17, 27 cases).
- **Interface change: the `roll` profile.** A profile now states the 10 fields of AgentCompass's `TaskProfile`: `work_kind` (one of 11 work kinds), `primary_level`
  (1..3), `secondary_kind`, `secondary_level`, `access`, `local_only`, `needs_visual`, `wants_fast`, `expected_hours` and `task_count`, plus `self` and `reason`.
  The engine derives `axis_demand`, `needs_gui`, `read_only_review` and `multi_task`; a caller may give them and they must agree with the profile, and the
  classifier may not state them. A profile in the shape of plugin 0.4.x (`reasoning_depth`, `code_complexity`, `interaction_style`, `hours_confidence`, `urgency`,
  `axis_demand.divergence`, ...) is refused with `invalid_caller_profile`, naming the field: nothing reads the old shape. `ghost.json` and its locales describe the new fields.
- **The classifier prompt** carries AgentCompass's `SCORER_PROMPT` verbatim (every CRITICAL RULE), then the plugin's security rule and JSON contract. The answer is
  checked by the schema and by the engine's own `validateProfile` (a `code_audit` is read-only; a local `code_implementation` or `frontend_ui` writes). All 27 cases
  fit a short task; a task longer than about 19,100 characters once JSON-escaped is refused with `task_too_long_for_classifier`.
- **State written by 0.4.x.** `score-cache.json` entries are derived and are not migrated: the cache version is 5 and every entry is checked again by the engine
  when read, so an old answer is a miss and the task is classified again; old entries age out (10 minutes by default). Receipts are records of what was decided
  and are kept as written: a receipt still in `prepared` or `create_rejected` is routed again with the new engine on the next `roll`, one past that is returned
  as recorded. Classifier and create cooldowns and `config.json` keep their shape. The plugin reads no local user-score table, so there is none to upgrade.
- Measured on the 102-row catalog of the real Cindy 0.1.140 run (399 offered pairs, every one a candidate in both): with the demand of that record's
  profile, 111 pairs route automatically (0.4.2: 93). gpt-6.2-sol has its own row and scores, and gpt-5.6-luna covers more efforts. The 288 pairs left out are
  data gaps that each name what is missing: 45 on five models with no row, 156 same-series estimates with no Time/Task, 87 on cells with no value at that effort.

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
