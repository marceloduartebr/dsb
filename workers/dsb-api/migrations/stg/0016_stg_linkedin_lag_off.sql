-- dsb-staging only (apply after 0016): STG never posts to LinkedIn, so the LinkedIn lag check only makes noise there.
UPDATE health_checks SET enabled = 0 WHERE name = 'linkedin_overdue';
UPDATE issues
   SET status = 'resolved', resolved_at = strftime('%Y-%m-%dT%H:%M:%fZ','now'), resolved_by = 'migration 0016 (stg)',
       resolution = 'STG never posts to LinkedIn: the lag check is off in STG'
 WHERE check_name = 'linkedin_overdue' AND status IN ('open', 'in_progress');
