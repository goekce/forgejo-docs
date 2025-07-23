---
title: 'Gitea migration of version 1.23'
license: 'CC-BY-SA-4.0'
---

**WARNING:** ⚠⚠⚠ The following upgrade process is unsupported. ⚠⚠⚠

Make sure that you

- have a backup (and test restore)
- do not use features of Gitea 1.23 (or newer)
- have fully understood the steps below

## What is the issue migrating from Gitea 1.23 to Forgejo?

In December 2024, [it was decided that Gitea 1.22 is the last version to allow a transparent upgrade to Forgejo](https://forgejo.org/2024-12-gitea-compatibility/).
Afterward the database model diverged. That means, that the Gitea team added fields to tables, created new tables, or (not yet in version 1.23) also deleted tables.
Forgejo as well as Gitea are using database migrations, which allow to migrate in one direction. However, there is no "downgrade" option without manual actions.

The changes the database from Gitea 1.22 to Gitea 1.23 were tracked an can be reverted by performing the following SQL statements. This is neither supported by Gitea nor by Forgejo. The migrations are numbered, the breaking point was migration 299. The migrations can be found in [Gitea's github](https://github.com/go-gitea/gitea/tree/release/v1.23/models/migrations/v1_23).
If you have a newer version of Gitea it will be necessary to check migrations that were added in newer versions. It might be the case that it is not possible to switch over to Forgejo. You have to go manually through all the migrations, understand them, and find a way to revert these.

Things which could be an issue for newer Gitea release (non-exhaustive):

- dropped columns
- dropped tables
- dropped indixes
- extensive data migration

In case of Gitea 1.22 to Gitea 1.23 mostly tables, columns, and indexes were added. There was one exception: a data migration which was treated as irrelevant – this might not be the case for you – as it only touches dates after year 9999.
To go back to the state of database model of Gitea 1.22, the newly added tables, columns, and indixes have to be removed again.
Make sure, that there these column and tables do not contain data, which could be relevant for you or your users / customers.

In the following you find the SQL statements for a PostgreSQL database which were used to roll back to the database model for gitea 1.22.

Again: Test this in advance.

**WARNING:** ⚠⚠⚠ This was only tested with a PostgreSQL database. Syntax might be different for you database ⚠⚠⚠.

```
alter table issue drop column time_estimate ; -- 311
alter table protected_branch drop column priority; -- 310
drop index "IDX_notification_commit_id", "IDX_notification_issue_id", "IDX_notification_repo_id" , "IDX_notification_source", "IDX_notification_status",  "IDX_notification_u_s_uu" , "IDX_notification_updated_by",  "IDX_notification_user_id"; -- 309
drop index "IDX_action_r_u_d", "IDX_action_au_r_c_u_d", "IDX_action_c_u", "IDX_action_c_u_d"; -- 308

-- 307 was only a data migration fix for dates after year 9999

alter table protected_branch drop column block_admin_merge_override; -- 306
drop table repo_license; -- 305
alter table release drop column sha1; -- 304
alter table comment drop column comment_meta_data; -- 303
alter table action_task drop column stopped, drop column log_expired; -- 302
alter table oauth2_application drop column skip_secondary_authorization; -- 301
alter table protected_branch drop column can_force_push, drop column enable_force_push_allowlist,drop column force_push_allowlist_user_i_ds, drop column  force_push_allowlist_team_i_ds, drop column force_push_allowlist_deploy_keys; -- 300
alter table issue drop column content_version; alter table comment drop column content_version; -- 299

update version set version=298;

```

Afterwards you can perform the [Gitea 1.22 to Forgejo migration](from-gitea).
Good luck.
