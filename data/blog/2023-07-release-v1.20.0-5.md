---
title: Forgejo v1.20 is available
publishDate: 2023-07-24
tags: ['releases']
excerpt: Forgejo v1.20 is available ....
---

[Forgejo v1.20.0-5](https://codeberg.org/forgejo/forgejo/releases/tag/v1.20.0-5)
was released. ...

The most prominent new features are:

- **[Actions](/docs/v1.20/user/actions)**: the internal CI graduated from **experimental** to **[alpha](https://en.wikipedia.org/wiki/Software_release_life_cycle#Alpha)** and is now used by Forgejo to verify pull requests and was used to create this release. It comes with a [user](/docs/v1.20/user/actions) documentation that includes examples and an extensive [administrator](/docs/v1.20/admin/actions) guide to set it up.
- ...

Read more [in the Forgejo v1.20.0-5 release notes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/RELEASE-NOTES.md#1-20-0-5)

### Forgejo Actions

Although [Forgejo Actions](/docs/v1.20/user/actions) is **not yet production ready**, it became good enough for Forgejo itself to use in production. It [verifies pull requests](https://codeberg.org/forgejo/forgejo/actions) (see also the [testing workflow](https://codeberg.org/forgejo/forgejo/src/commit/60b10cd66051ffd4cbdbae9a4aa63aa0f55b2e8d/.forgejo/workflows/testing.yml)), [builds](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/.forgejo/workflows/build-release.yml) and [publishes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/.forgejo/workflows/publish-release.yml) releases (this one and the release candidates before it).

It is still considered **[alpha](https://en.wikipedia.org/wiki/Software_release_life_cycle#Alpha)** stage because:

- the [Forgejo runner](https://code.forgejo.org/forgejo/runner) is **not secure enough**
- a single `Forgejo runner` will poll `Forgejo` every two seconds by default which is not scalable
- some errors only show in the `Forgejo runner` logs and not in the `Forgejo` user interface which is not a good user experience

The security is most concerning and `Forgejo` took the following precautions to reduce the risks in its own infrastructure.

- **Do not trust any web application with secrets.** The `Forgejo`
  release process needs a GPG private key to sign the binaries
  before they are
  [uploaded](https://codeberg.org/forgejo/forgejo/releases). A web
  application with a large attack surface such as `Forgejo` or
  `GitLab` must not be trusted to keep such a secret safe. Instead a
  `Forgejo` instance dedicated to signing the releases was installed
  behind a VPN.
- **LXC containers confinement.** All `Forgejo runners` are deployed
  in [dedicated LXC
  containers](/docs/v1.20/developer/infrastructure/#installing-forgejo-runners)
  and re-installed from scratch from time to time.

In addition, the [required pull request
approval](/docs/v1.20/user/actions/#pull-request-actions-are-moderated)
prevents unknown users from triggering a task that would include a
malicious workflow.

### Federation

Does `Forgejo` support federation? Not yet. Was there progress? Yes.

The monthly report [have details](https://forgejo.org/tag/report/) on
these progress and the [State of the Forge Federation: 2023
edition](https://forgefriends.org/blog/2023/06/21/2023-06-state-forge-federation/)
published last month explains how Forgejo fits in the big picture.

Forges have existed for twenty years and none of them has achieved
data portability let alone federation. Forgejo is yet to celebrate its
first birthday and it will take it a little time to get there. One
thing is for sure: at this point no other forge is doing concrete work
in this direction.

### Get Forgejo v1.20

See the [download page](/download)
for instructions on how to install Forgejo, and read the
[release notes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/RELEASE-NOTES.md#1-20-0-5)
for more information.

### Upgrading

Carefully read
[the breaking changes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/RELEASE-NOTES.md#1-20-0-5)
section of the release notes.

The actual upgrade process is as simple as replacing the binary or container image
with the corresponding [Forgejo binary](https://codeberg.org/forgejo/forgejo/releases/tag/v1.20.0-5)
or [container image](https://codeberg.org/forgejo/-/packages/container/forgejo/1.20.0-5).
If you're using the container images, you can use the
[`1.20` tag](https://codeberg.org/forgejo/-/packages/container/forgejo/1.20)
to stay up to date with the latest `1.20.x` point release automatically.

Make sure to check the [Forgejo upgrade
documentation](/docs/v1.20/admin/upgrade) for
recommendations on how to properly backup your instance before the
upgrade. It also covers upgrading from Gitea, as far back as version 1.2.0.
Forgejo includes all of Gitea v1.20.

### Contribute to Forgejo

If you have any feedback or suggestions for Forgejo, we'd love to hear from you!
Open an issue on [our issue tracker](https://codeberg.org/forgejo/forgejo/issues)
for feature requests or bug reports, find us [on the Fediverse](https://floss.social/@forgejo),
or drop into [our Matrix space](https://matrix.to/#/#forgejo:matrix.org)
([main chat room](https://matrix.to/#/#forgejo-chat:matrix.org)) and say hi!
