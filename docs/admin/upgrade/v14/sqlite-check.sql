SELECT id FROM stopwatch WHERE
    NOT EXISTS (SELECT id FROM issue WHERE issue.id = stopwatch.issue_id)
    OR
    NOT EXISTS (SELECT id FROM "user" WHERE "user".id = stopwatch.user_id)
;

SELECT id FROM tracked_time WHERE
    (
        user_id IS NOT NULL AND
        NOT EXISTS (SELECT id FROM "user" WHERE "user".id = tracked_time.user_id)
    )
    OR
    NOT EXISTS (SELECT id FROM issue WHERE issue.id = tracked_time.issue_id)
;

SELECT id FROM access WHERE
    NOT EXISTS (SELECT id FROM repository WHERE repository.id = access.repo_id)
    OR
    NOT EXISTS (SELECT id FROM "user" WHERE "user".id = access.user_id)
;

SELECT id FROM collaboration WHERE
    NOT EXISTS (SELECT id FROM repository WHERE repository.id = collaboration.repo_id)
    OR
    NOT EXISTS (SELECT id FROM "user" WHERE "user".id = collaboration.user_id)
;

SELECT id FROM forgejo_auth_token WHERE
    NOT EXISTS (SELECT id FROM "user" WHERE "user".id = forgejo_auth_token.uid)
;

SELECT id FROM pull_request WHERE
    NOT EXISTS (SELECT id FROM issue WHERE issue.id = pull_request.issue_id)
    OR
    NOT EXISTS (SELECT id FROM repository WHERE repository.id = pull_request.base_repo_id)
;
