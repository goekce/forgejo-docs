---
title: Forgejo v1.21 release candidates
publishDate: 2023-09-22
tags: ['releases', 'rc']
release: 1.21.0-0-rc0
excerpt: The first Forgejo v1.21 release candidate is ready for testing. Discover an improved internal CI/CD with documentation, new API features, ???
---

Today the first release candidate for the upcoming Forgejo v1.21 release [was published](https://codeberg.org/forgejo-experimental/forgejo/releases/tag/v1.21.0-0-rc0) and the [documentation](/docs/v1.21) updated. It is meant for testing only: **do not upgrade a production instance with it**.

The highlights are:

- ???

The [draft release notes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/RELEASE-NOTES.md#draft-1-21-0-0) have a categorized list of the most significant changes:

- `[API]` REST API.
- `[CI]` Forgejo's own Continuous Integration.
- `[MODERATION]` moderation tools.
- `[PACKAGES]` package registries.
- `[REFACTOR]` internal refactors.
- `[UI / UX]` User Interface and User eXperience.
- `[WEBHOOK]` webhooks and notifications triggered when something happens in Forgejo.

Make sure to [check the breaking
changes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/RELEASE-NOTES.md#draft-1-21-0-0)
(look for the string `BREAKING`) and get your production instance
ready for when the v1.21 release is available.

There was progress regarding federation with the integration of the
[F3 driver](https://codeberg.org/forgejo/forgejo/commits/branch/forgejo-f3)
in the codebase (an essential building block to synchronize forges
with each other) but nothing is ready for experimenting yet.

### Try it out

The release candidate is published in [the dedicated "experimental"
Forgejo organization](https://codeberg.org/forgejo-experimental) and
can be downloaded from:

- Containers at https://codeberg.org/forgejo-experimental/-/packages/container/forgejo/1.21
- Binaries at https://codeberg.org/forgejo-experimental/forgejo/releases/tag/v1.21.0-0-rc0

Checkout the v1.21 documentation section for detailed
[installation instructions](/docs/v1.21/admin/installation).

It will be updated based on your feedback until it becomes robust enough to be released.

### Help write good release notes

The best release notes are meant to articulate the needs and benefits
of new features and the actions recommended for breaking changes so
Forgejo admins quickly know if it is of interest to them.

The [current draft release
notes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/RELEASE-NOTES.md#draft-1-21-0-0)
are still incomplete. They will be finished by the time the release is published
and you can help make them better.

### Contribute to Forgejo

If you have any feedback or suggestions for Forgejo, we'd love to hear from you!
Open an issue on [the issue tracker](https://codeberg.org/forgejo/forgejo/issues)
for feature requests or bug reports. You can also find us [on the Fediverse](https://floss.social/@forgejo),
or drop by [the Matrix space](https://matrix.to/#/#forgejo:matrix.org)
([main chat room](https://matrix.to/#/#forgejo-chat:matrix.org)) to say hi!
