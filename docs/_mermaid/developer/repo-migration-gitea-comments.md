```mermaid
sequenceDiagram
    participant migrations/migrate.go
    participant gitea_downloader.go
    participant gitea_uploader.go
    participant code.gitea.io/sdk/gitea

    migrations/migrate.go->>migrations/migrate.go: migrateRepository(..., downloader, uploader, ...)
    migrations/migrate.go->>gitea_downloader.go: downloader.SupportGetRepoComments()
    gitea_downloader.go-->>migrations/migrate.go: 'false'
    alt opts.Issues
        migrations/migrate.go->>gitea_downloader.go: downloader.GetIssues()
        gitea_downloader.go->>code.gitea.io/sdk/gitea: g.client.ListRepoIssues(...)
        migrations/migrate.go->>gitea_uploader.go: uploader.CreateIssues()
        alt opts.Comments && !supportAllComments
            loop
                migrations/migrate.go->>gitea_downloader.go: downloader.GetComments(issue)
                gitea_downloader.go->>gitea_downloader.go: downloader.getIssueComments(foreignIndex, page)
                gitea_downloader.go->>code.gitea.io/sdk/gitea: g.client.ListIssueComments(...)
            end
            migrations/migrate.go->>gitea_uploader.go: uploader.CreateComments(allComments...)
        end
    end
```
