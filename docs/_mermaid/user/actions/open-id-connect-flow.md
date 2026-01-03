```mermaid
sequenceDiagram
    autonumber
    participant Forgejo Runner
    participant Forgejo
    participant External Platform

    Forgejo Runner->>Forgejo: Request OIDC ID token
    activate Forgejo
        Forgejo-->>Forgejo Runner: Generate and return OIDC ID token
    deactivate Forgejo
    Forgejo Runner->>External Platform: Exchange ID token for external credentials
    activate External Platform
        External Platform-->>Forgejo: Request OIDC metadata and signing keys
        activate Forgejo
            Forgejo-->>External Platform: Respond with OIDC metadata and signing keys
        deactivate Forgejo
        External Platform-->>External Platform: Verify ID token signature and claims
        External Platform-->>Forgejo Runner: Return credentials
    deactivate External Platform

```
