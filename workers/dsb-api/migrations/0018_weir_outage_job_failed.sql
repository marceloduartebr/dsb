-- 0018: a Weir outage is one issue (kind weir_outage, src/issues.js).
-- Before: one outage opened a warning per agent report (inbox stale, MCP timeout) plus a job_failed error for the
-- X radar run it broke, three issues for one event (2026-12-21).
-- Now: an x-radar run that failed because of Weir is folded into the weir_outage issue (which turns red) and its id
-- is kept in that issue's detail.jobs, so this check skips exactly those runs, also after the outage closes or is ignored.
DROP VIEW IF EXISTS v_hc_job_failed;
CREATE VIEW v_hc_job_failed AS
SELECT 'job_failed:' || j.id AS fingerprint, 'job_failed' AS kind, 'error' AS severity,
       'job' AS stage, NULL AS post_id, NULL AS publication_id,
       'Job ' || j.job || ' finished with an error: ' || IFNULL(j.notes, 'no detail') AS summary,
       'Read the job run notes and fix the cause' AS suggested_action
FROM job_runs j
WHERE j.status = 'error' AND julianday('now') - julianday(j.started_at) <= 7
  AND NOT EXISTS (SELECT 1 FROM issues i
                  WHERE i.fingerprint = 'job_failed:' || j.id
                    AND i.status IN ('resolved','ignored') AND i.resolved_by IS NOT 'auto')
  AND NOT EXISTS (SELECT 1 FROM issues o, json_each(CASE WHEN json_valid(o.detail) THEN o.detail ELSE '{}' END, '$.jobs') x
                  WHERE o.kind = 'weir_outage' AND x.value = j.id);
