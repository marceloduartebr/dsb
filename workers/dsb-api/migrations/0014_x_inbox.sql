-- 0014: X radar inbox fed by the Weir monitor webhook (Marcelo, 2026-11-28). One Weir search monitor per
-- @DSBriefing list (query `list:<id> -filter:replies within_time:1d`, hourly) POSTs its new posts to
-- POST /webhooks/weir; the radar reads them back with GET /x/inbox?since=… instead of the monitor results.
CREATE TABLE weir_events (
  event_id     TEXT PRIMARY KEY,                -- weir-event-id: retries keep it, so a redelivery is a no-op
  type         TEXT NOT NULL,
  monitor_id   TEXT,
  run_id       TEXT,
  results      INTEGER NOT NULL DEFAULT 0,      -- items in the delivery
  inserted     INTEGER NOT NULL DEFAULT 0,      -- new rows in x_inbox
  error_summary TEXT,                           -- monitor.run.failed
  received_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE x_inbox (
  id           INTEGER PRIMARY KEY,
  x_id         TEXT NOT NULL UNIQUE,            -- X post id; the same post from two lists is stored once
  monitor_id   TEXT,
  event_id     TEXT,
  author       TEXT,
  url          TEXT NOT NULL,
  text         TEXT,
  links        TEXT,                            -- JSON array of article links (expanded when Weir sends them)
  posted_at    TEXT NOT NULL,                   -- from createdAt, else from the X id (snowflake)
  received_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  competitors  TEXT,                            -- JSON array of BigID competitor names found in the text
  dedup_post_id INTEGER                         -- an existing post whose key matches one of the links
);
CREATE INDEX x_inbox_posted ON x_inbox (posted_at);
