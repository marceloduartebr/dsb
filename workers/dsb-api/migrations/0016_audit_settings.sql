-- 0016: audit thresholds Marcelo adjusts in the Audit tab (Thresholds card), read by the health views at each sweep
-- (Marcelo, 2026-12-09). One cover rule: a cover is required only once a post is approved; it is a warning for
-- cover_grace_min after approval (Approve starts the covers run at once), then an error. LinkedIn and X lag count
-- business days (Mon–Fri, Brasília dates, from the day after the PT blog article), warning at *_warn_bdays and
-- error at *_error_bdays, and say how far behind the post is.
CREATE TABLE audit_settings (
  key        TEXT PRIMARY KEY,
  value      INTEGER NOT NULL,
  updated_by TEXT,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  CHECK (
    (key = 'cover_grace_min' AND value BETWEEN 5 AND 720) OR
    (key IN ('linkedin_warn_bdays', 'x_warn_bdays') AND value BETWEEN 1 AND 10) OR
    (key IN ('linkedin_error_bdays', 'x_error_bdays') AND value BETWEEN 1 AND 20)
  )
);
INSERT INTO audit_settings (key, value) VALUES
  ('cover_grace_min', 30), ('linkedin_warn_bdays', 1), ('linkedin_error_bdays', 3), ('x_warn_bdays', 2), ('x_error_bdays', 4);

DROP VIEW IF EXISTS v_hc_missing_cover;
CREATE VIEW v_hc_missing_cover AS
WITH g AS (SELECT COALESCE((SELECT value FROM audit_settings WHERE key = 'cover_grace_min'), 30) AS m),
c AS (
  SELECT p.id, p.topic, CAST((julianday('now') - julianday(p.approved_at)) * 1440 AS INTEGER) AS age
  FROM posts p
  WHERE p.status = 'approved' AND (p.image_source = 'none' OR IFNULL(p.image_url, '') = '')
)
SELECT 'missing_cover:' || c.id AS fingerprint, 'missing_cover' AS kind,
       CASE WHEN c.age IS NULL OR c.age >= g.m THEN 'error' ELSE 'warning' END AS severity,
       'cover' AS stage, c.id AS post_id, NULL AS publication_id,
       'No cover, approved ' || CASE WHEN c.age IS NULL THEN 'earlier'
                                      WHEN c.age < 120 THEN c.age || ' min ago'
                                      WHEN c.age < 2880 THEN (c.age / 60) || ' h ago'
                                      ELSE (c.age / 1440) || ' days ago' END || ': ' || c.topic AS summary,
       'Run dsb-covers for this post (Approve in DSB Admin starts it); the blog skips a post without a cover' AS suggested_action
FROM c, g;

DROP VIEW IF EXISTS v_hc_linkedin_overdue;
CREATE VIEW v_hc_linkedin_overdue AS
WITH s AS (
  SELECT COALESCE((SELECT value FROM audit_settings WHERE key = 'linkedin_warn_bdays'), 1) AS warn,
         COALESCE((SELECT value FROM audit_settings WHERE key = 'linkedin_error_bdays'), 3) AS err
),
waiting AS (
  SELECT p.id, p.topic, date(b.published_at, '-3 hours') AS d0,
         CAST(julianday(date('now', '-3 hours')) - julianday(date(b.published_at, '-3 hours')) AS INTEGER) AS n,
         CAST(strftime('%w', date(b.published_at, '-3 hours')) AS INTEGER) AS w0
  FROM posts p
  JOIN publications b ON b.post_id = p.id AND b.channel = 'blog' AND b.lang = 'pt' AND b.status = 'published'
  WHERE p.status <> 'removed'
    AND NOT EXISTS (SELECT 1 FROM publications c WHERE c.post_id = p.id AND c.channel = 'linkedin')
),
aged AS (SELECT w.*, (w.n / 7) * 5 + ((n % 7) >= 1 AND ((w0 + 1) % 7) NOT IN (0, 6)) + ((n % 7) >= 2 AND ((w0 + 2) % 7) NOT IN (0, 6)) + ((n % 7) >= 3 AND ((w0 + 3) % 7) NOT IN (0, 6)) + ((n % 7) >= 4 AND ((w0 + 4) % 7) NOT IN (0, 6)) + ((n % 7) >= 5 AND ((w0 + 5) % 7) NOT IN (0, 6)) + ((n % 7) >= 6 AND ((w0 + 6) % 7) NOT IN (0, 6)) AS bd FROM waiting w)
SELECT 'linkedin_overdue:' || a.id AS fingerprint, 'channel_overdue' AS kind,
       CASE WHEN a.bd >= s.err THEN 'error' ELSE 'warning' END AS severity,
       'linkedin' AS stage, a.id AS post_id, NULL AS publication_id,
       'LinkedIn ' || a.bd || ' business day' || CASE WHEN a.bd = 1 THEN '' ELSE 's' END || ' behind (on the blog since '
         || substr('SunMonTueWedThuFriSat', a.w0 * 3 + 1, 3) || ' ' || CAST(strftime('%d', a.d0) AS INTEGER) || ' '
         || substr('JanFebMarAprMayJunJulAugSepOctNovDec', (CAST(strftime('%m', a.d0) AS INTEGER) - 1) * 3 + 1, 3) || '): ' || a.topic AS summary,
       'Check the LinkedIn job (cover, post text, Composio limits)' AS suggested_action
FROM aged a, s
WHERE a.bd >= s.warn;

DROP VIEW IF EXISTS v_hc_x_overdue;
CREATE VIEW v_hc_x_overdue AS
WITH s AS (
  SELECT COALESCE((SELECT value FROM audit_settings WHERE key = 'x_warn_bdays'), 2) AS warn,
         COALESCE((SELECT value FROM audit_settings WHERE key = 'x_error_bdays'), 4) AS err
),
waiting AS (
  SELECT p.id, p.topic, date(b.published_at, '-3 hours') AS d0,
         CAST(julianday(date('now', '-3 hours')) - julianday(date(b.published_at, '-3 hours')) AS INTEGER) AS n,
         CAST(strftime('%w', date(b.published_at, '-3 hours')) AS INTEGER) AS w0
  FROM posts p
  JOIN publications b ON b.post_id = p.id AND b.channel = 'blog' AND b.lang = 'pt' AND b.status = 'published'
  WHERE p.status <> 'removed'
    AND NOT EXISTS (SELECT 1 FROM publications c WHERE c.post_id = p.id AND c.channel = 'x')
),
aged AS (SELECT w.*, (w.n / 7) * 5 + ((n % 7) >= 1 AND ((w0 + 1) % 7) NOT IN (0, 6)) + ((n % 7) >= 2 AND ((w0 + 2) % 7) NOT IN (0, 6)) + ((n % 7) >= 3 AND ((w0 + 3) % 7) NOT IN (0, 6)) + ((n % 7) >= 4 AND ((w0 + 4) % 7) NOT IN (0, 6)) + ((n % 7) >= 5 AND ((w0 + 5) % 7) NOT IN (0, 6)) + ((n % 7) >= 6 AND ((w0 + 6) % 7) NOT IN (0, 6)) AS bd FROM waiting w)
SELECT 'x_overdue:' || a.id AS fingerprint, 'channel_overdue' AS kind,
       CASE WHEN a.bd >= s.err THEN 'error' ELSE 'warning' END AS severity,
       'x' AS stage, a.id AS post_id, NULL AS publication_id,
       'X ' || a.bd || ' business day' || CASE WHEN a.bd = 1 THEN '' ELSE 's' END || ' behind (on the blog since '
         || substr('SunMonTueWedThuFriSat', a.w0 * 3 + 1, 3) || ' ' || CAST(strftime('%d', a.d0) AS INTEGER) || ' '
         || substr('JanFebMarAprMayJunJulAugSepOctNovDec', (CAST(strftime('%m', a.d0) AS INTEGER) - 1) * 3 + 1, 3) || '): ' || a.topic AS summary,
       'Check the X job (MINIPC built-in browser, @DSBriefing session)' AS suggested_action
FROM aged a, s
WHERE a.bd >= s.warn;

UPDATE health_checks SET description = 'Approved without a cover (warning during the grace period, then error)' WHERE name = 'missing_cover';
UPDATE health_checks SET description = 'On the blog without LinkedIn for the warning/error business days in audit_settings' WHERE name = 'linkedin_overdue';
UPDATE health_checks SET description = 'On the blog without X for the warning/error business days in audit_settings' WHERE name = 'x_overdue';
