---
title: Repository Migration Issues
license: 'CC-BY-SA-4.0'
---

# Repository Migration

## Basic Pathway From Downloader to Uploader

```mermaid
sequenceDiagram
    participant api.go
    participant repo/migrate.go
    participant migrations/migrate.go
    participant github.go
    participant gitea_uploader.go

    api.go->>repo/migrate.go: Migrate(ctx *context.APIContext)
    repo/migrate.go->>migrations/migrate.go: MigrateRepository(ctx, ctx.Doer, repoOwner.Name, opts, nil)
    migrations/migrate.go->>migrations/migrate.go: migrateRepository(ctx, doer, downloader, uploader, opts, messenger)
    migrations/migrate.go->>github.go: supportAllComments := downloader.SupportGetRepoComments()
    github.go-->migrations/migrate.go: 'true'
    alt opts.Issues
        migrations/migrate.go->>github.go: downloader.GetIssues()
        migrations/migrate.go->>gitea_uploader.go: uploader.CreateIssues()
    end
    alt opts.PullRequests
        migrations/migrate.go->>github.go: downloader.GetPullRequests()
        migrations/migrate.go->>gitea_uploader.go: uploader.CreatePullRequests()
    end

    alt opts.Comments && supportAllComments
        migrations/migrate.go->>github.go: downloader.GetPullRequests()
        loop i
            migrations/migrate.go->>github.go: comments, isEnd, err := downloader.GetAllComments(i, commentBatchSize)
            github.go->>github.go: g.getClient().Issues.ListComments(g.ctx, g.repoOwner, g.repoName, 0, opt)
            alt check if only PRs or Issues should be migrated
                github.go->>github.go: g.filterByHTMLURL(comments, "/issues/") // could be "/pulls/" when excluding pulls
            end
        end
    end

    migrations/migrate.go->>github.go: downloader.GetAllComments(i, commentBatchSize)
    migrations/migrate.go->>gitea_uploader.go: uploader.CreateComments(comments...)
```
