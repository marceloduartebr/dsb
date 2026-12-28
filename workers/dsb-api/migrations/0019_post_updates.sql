-- 0019: "Update the post", an outcome of an issue in the Audit panel (Marcelo, 2026-12-28).
-- An issue such as stale_text says a post no longer matches the facts. Marcelo picks "Update the post"; the next blog
-- round claims the request, checks the source, edits the article (PT/ES/EN) and records the new text, which
-- resolves the issue. While a request waits, LinkedIn and X do not take the post (src/plan.js).
-- open → claimed → done | refused; cancelled when the issue is closed by hand first. A failed try goes back to open.
CREATE TABLE post_updates (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id        INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  issue_id       INTEGER REFERENCES issues(id) ON DELETE SET NULL,
  instructions   TEXT,                                -- Marcelo's optional note
  requested_by   TEXT NOT NULL,
  status         TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','claimed','done','refused','cancelled')),
  claimed_by     TEXT,
  claimed_at     TEXT,
  attempts       INTEGER NOT NULL DEFAULT 0,
  result         TEXT,                                -- what changed, why it was refused, or the last failure
  external_id    TEXT,                                -- commit sha of the edit
  created_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  finished_at    TEXT,
  CHECK (status NOT IN ('done','refused') OR result IS NOT NULL)
);
CREATE INDEX ix_post_updates_status ON post_updates(status, created_at);
CREATE INDEX ix_post_updates_issue ON post_updates(issue_id);
-- One waiting update per post.
CREATE UNIQUE INDEX ux_post_updates_live ON post_updates(post_id) WHERE status IN ('open','claimed');

-- Health check: a request no blog round finished within a day.
CREATE VIEW v_hc_post_update_waiting AS
SELECT 'post_update_waiting:' || u.id AS fingerprint, 'post_update_waiting' AS kind, 'warning' AS severity,
       'blog' AS stage, u.post_id AS post_id, NULL AS publication_id,
       'Post update waiting more than 24 h: ' || p.topic || IFNULL(' (last try: ' || u.result || ')', '') AS summary,
       'Check that the blog rounds run; LinkedIn and X hold this post until it is updated' AS suggested_action
FROM post_updates u JOIN posts p ON p.id = u.post_id
WHERE u.status IN ('open','claimed') AND p.status IN ('new','approved','published')
  AND julianday('now') - julianday(u.created_at) > 1;

INSERT INTO health_checks(name, view_name, description) VALUES
  ('post_update_waiting', 'v_hc_post_update_waiting', 'Requested post update not made within 24 h');
