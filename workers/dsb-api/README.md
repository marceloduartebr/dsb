# dsb-api

Data Security Briefing queue rules on Cloudflare D1. After cutover it is the only write path to the queue: agents (Grok, Claude), the management app (`dsb-fila`) and the audit app (`dsb-auditor`) all go through it.

## Access

- Domain `dsb-api.duarte.top`, used by the agents only. Without a valid token, 401; without secrets configured, 503.
- No cron of its own (the account is at the cron limit of the free plan).
- Apps: Service Binding with header `x-internal-token` (secret `INTERNAL_TOKEN`) and `x-actor` (Access e-mail or app name).
- Agents: `Authorization: Bearer` with `TOKEN_GROK` or `TOKEN_CLAUDE`. The actor and `added_by` (`grok` / `claude`) come from the token, not the body.
- Muse (Meta's agent): `Authorization: Bearer` with `TOKEN_MUSE`, actor `muse`, only `GET /dedup` and `POST /intake/requests` (anything else is 403 `scope_muse`). A Claude intake run reviews its links. Posts written from them carry `link_from: "muse"`, the metrics count them as `muse`, and their answers and duplicate refusals raise no push and no issue. Without the secret, Muse has no access.

## Rules enforced by the database and the API

| Rule | Where |
|---|---|
| Subject dedup: each CVE and the normalized source URL become unique keys | `post_keys` + `POST /posts` |
| Generic URLs (KEV catalog, "CISA adds" alerts) never become keys and require a CVE | `ignored_url_patterns` |
| A continuation of a subject only enters with `follow_up_of` (same chain) | `POST /posts` |
| A discarded subject only comes back as a follow-up; discarding requires a reason | `POST /posts/:id/status` |
| `published` is only set by the PT blog publication | `POST /publications/:id/result` |
| PT blog requires an approved post with a cover on `covers.duarte.top`, a briefing and a slug | `POST /publications` |
| LinkedIn, X and translations require the PT blog article to be published | `POST /publications` |
| One publication per post, channel and language (two agents never publish the same post) | `UNIQUE` on `publications` |
| BigID competitors: single list and editorial rule read by every agent | `competitors` + `GET /competitors` |
| Pulling a published post back (`removed`): only the queue app (internal token), with a reason; every live channel becomes `removal_pending` until the takedown confirms it; a removed post is never published again and keeps its dedup keys | `POST /posts/:id/status`, `GET /queue/removals`, `POST /publications/:id/result` |

## Values

- Post `status`: `new`, `approved`, `published`, `discarded`, `removed`. `type`: `incident`, `news`, `vulnerability`. `priority`: `normal`, `high`.
- Publication `status`: `pending`, `published`, `failed`, `skipped`, `removal_pending`, `removed`. `channel`: `blog`, `linkedin`, `x`. `lang`: `pt`, `es`, `en`.
- Issue `status`: `open`, `in_progress`, `resolved`, `ignored`. `severity`: `info`, `warning`, `error`, `critical`.

## Issues

No problem stays a bare error in a response:

- **API rejections** become issues (`source = api`) with the payload sent, the agent and a suggested action. The response carries the id in `issue`. The same rejection repeated only increments `occurrences`.
- **Health checks** (`health_checks` + `v_hc_*` views) run on `POST /sweep`, triggered by the `dsb-auditor` cron and at the end of each job (`PATCH /jobs/:id`). What stops happening is resolved automatically.
- **Agent reports** come in through `POST /issues`.
- Closing manually (`resolved` or `ignored`) requires a note. An ignored issue does not reopen.
- **Update the post** (migration 0019, `src/updates.js`): an Audit panel outcome for an agent's issue about a post (for example `stale_text`). `POST /issues/:id/update-post {instructions?}` (DSB Admin only) queues a `post_updates` request and puts the issue in progress; Marcelo's pick is the approval, there is no review step. At the start of a blog round the run reads `GET /updates`, claims each (`POST /updates/:id/claim`), edits the article and records it (`POST /updates/:id/result`, with `claim` = the claim's `claimed_at`): `done` saves `briefing_md`, `post_text` and the live PT/ES/EN bodies and resolves the issue, `refused` reopens it with the reason, `failed` leaves it for the next round. While a request waits, `GET /plan/round` holds the post on every channel (`reason: update_pending`) and a claim for blog/pt, LinkedIn or X answers 409 `update_pending`. Not done after 24 h → `post_update_waiting`. Copies already on LinkedIn or X are not edited.

## X radar inbox (Weir)

The seven Weir search monitors (one per @DSBriefing list, query `list:<id> -filter:replies within_time:1d`, hourly) point at one Weir webhook whose URL is `https://dsb-api.duarte.top/webhooks/weir` (STG: `dsb-api-stg.duarte.top`). The route takes no Bearer: it checks `weir-signature` = hex HMAC-SHA256 of `{weir-timestamp}.{weir-event-id}.{raw body}` with the secret `WEIR_WEBHOOK_SECRET` (the `whsec_…` value Weir shows once when the webhook is created), rejects timestamps more than 5 minutes off, and ignores a redelivered event id. Each post is stored once in `x_inbox` with its post time (from `createdAt`, else the X id), its article links, the BigID competitor names it mentions and any existing post one of its links already belongs to. `monitor.run.failed` becomes an issue: when Weir says it cannot reach its source it is a signal of the one open `weir_outage` issue, otherwise one `weir_monitor_failed` per monitor. A Weir outage is one issue for one event (migration 0018): the webhook's source-down failures, agent reports of a Weir kind (`weir_unavailable`, `weir_inbox_stale`, `weir_timeout`, …, whatever their fingerprint) and an `x-radar` run that ends in error with a Weir reason in its notes all land on it. Each adds a signal to `detail.signals`, the severity only goes up (a failed radar run turns it red), and the folded run gets no `job_failed` issue of its own. A later `monitor.result.created` (Weir `createdAt` after the newest signal) closes it when deliveries were part of the outage (source down, stale inbox), and that monitor's failure; an MCP-only outage closes on the next `x-radar` run that ends ok (`resolved_by = 'auto'`). Ignoring it covers further reports for 6 h. Each report reads Weir's status page (`https://weirapp.io/status`, HTML only, no JSON feed; at most every 10 min) and the sweep re-reads it every 15 min while the outage is open (`src/weirstatus.js`): `detail.weir_status` keeps the components (API, X, Monitors, Webhooks…) and their state, the summary ends with what Weir says ("Weir status: X Degraded…"), and when every component we use is Operational the suggested action points at our side instead (webhook, secret, monitors, connector, credits). Rows older than 30 days are dropped. A monitor has one webhook, so it points at production, and production relays each verified delivery unchanged to STG (var `WEIR_FORWARD_URL`; STG needs the same `WEIR_WEBHOOK_SECRET`).

`GET /x/inbox?since=<ISO>` returns the radar's candidates by post time (a link, no dedup hit, no competitor); `&all=1` returns everything, with counts. The X token may read it.

## Routes

See the comment at the top of `src/index.js`.

## Typical job flow

```
POST /jobs {job}                                   → id
GET  /queue/blog                                   → posts ready to publish
POST /publications {post_id, channel, lang}        → claim (409 if another job took it)
… publish on the channel …
POST /publications/:id/result {status, url | error}
PATCH /jobs/:id {status, items_read, items_written, notes}   → closes the job and sweeps
```

## Database

- Test phase: binding `DB` → `dsb-staging`. At cutover, switch it to the production database.
- `migrations/`: `0001_schema.sql` (posts, keys, publications, events, jobs), `0002_issues.sql` (issues and health checks), `0003_competitors.sql`. On `dsb-staging` they were applied through the D1 API on 2026-11-16; on a new database, apply them with `npx wrangler d1 migrations apply <database> --remote`.
- D1 limits long `LIKE` patterns and compound `SELECT`s with many terms, so generic URLs use `substr`/`instr` and each check is its own view.
- Full Notion load and X backfill: see `load/README.md`.

## Tests

`npm test` at the repository root (or `node --test workers/dsb-api/test/*.test.mjs`). The tests run the whole API on SQLite (`node:sqlite`) with the real migrations.

## Deploy

```
cd workers/dsb-api
npx wrangler secret put INTERNAL_TOKEN
npx wrangler secret put TOKEN_GROK
npx wrangler secret put TOKEN_CLAUDE
npx wrangler deploy
```

## Removal (takedown)

1. The queue app sets `removed` with the reason (`POST /posts/:id/status {to: removed, reason}`, internal token only; agents get `removal_not_allowed` and report a `removal_suggested` issue instead).
2. Every channel row still `published` becomes `removal_pending` (`GET /queue/removals`).
3. The takedown records each channel: `POST /publications/:id/result {status: removed}` or `{status: removal_failed, error}`.
4. The `removal_pending` health check raises an issue for a channel still live after 1 h or after a failed attempt.

On STG the queue app runs the takedown as a dry run (nothing is deleted, the note says so). The live executors (blog commit of the PT/ES/EN files, LinkedIn through Composio, X by hand in the browser) are connected at cutover.
