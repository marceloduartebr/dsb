-- 0015: @DSBriefing's own tweets, delivered by an 8th Weir monitor (`from:DSBriefing within_time:1d`, hourly) on the
-- same webhook as the radar lists (Marcelo, 2026-12-03). dsb-api matches each tweet to its X publication by the blog
-- link it carries (src/xself.js): an UNCERTAIN or failed publication whose tweet shows up is recorded published; one
-- with no tweet after a later run of that monitor is released for retry. Own tweets do not go to x_inbox.
CREATE TABLE x_own (
  x_id        TEXT PRIMARY KEY,                -- tweet id
  event_id    TEXT,                            -- weir-event-id of the delivery
  url         TEXT NOT NULL,
  text        TEXT,
  links       TEXT,                            -- JSON array of the links in the tweet
  post_id     INTEGER REFERENCES posts(id) ON DELETE SET NULL, -- matched by blog link; NULL = no blog link found
  posted_at   TEXT NOT NULL,                   -- from the snowflake id
  received_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  outcome     TEXT                             -- what the match did: recorded, filled, already, duplicate, skipped_post, no_post
);
CREATE INDEX x_own_post ON x_own (post_id);
CREATE INDEX x_own_received ON x_own (received_at);
