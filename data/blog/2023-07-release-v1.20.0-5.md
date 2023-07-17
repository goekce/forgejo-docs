---
title: Forgejo v1.20 is available
publishDate: 2023-07-24
tags: ['releases']
excerpt: Forgejo v1.20 is available ....
---

[Forgejo v1.20.0-5](https://codeberg.org/forgejo/forgejo/releases/tag/v1.20.0-5)
was released. ...

The most prominent changes are:

- **[Actions](/docs/v1.20/user/actions)**: the internal CI graduated from **experimental** to **[alpha](https://en.wikipedia.org/wiki/Software_release_life_cycle#Alpha)** and is now used by Forgejo to verify pull requests and to create releases, including this one. It comes with a [user](/docs/v1.20/user/actions) documentation that includes examples and an extensive [administrator](/docs/v1.20/admin/actions) guide to set it up.
- The web editor used when creating issues, adding comments, etc. [changed](https://codeberg.org/forgejo/forgejo/commit/5cc0801de90d16b4d528e62de11c9b525be5d122) from [EasyMDE](https://github.com/Ionaru/easy-markdown-editor) which was no longer actively maintained to [GitHub markdown](https://github.com/github/markdown-toolbar-element). To help with the transition it is still possible to switch back to using EasyMDE using the double arrow button in the menubar.
- User profile customization with a Markdown file](https://codeberg.org/forgejo/forgejo/commit/c090f87a8db5b51e0aa9c7278b38ddc862c048ac)
  The profile page of a user is rendered using the `README.md` file of the `.profile` repository, if it exists. It is a
  breaking change because it will display the .profile/README.md of a pre-existing repository, private or not.
- Blocking another user is desirable if they are acting maliciously or are spamming your repository. When you block a user, Forgejo does not explicitly notify them, but they may learn through an interaction with you that is blocked. [Read more about blocking users](https://forgejo.org/docs/v1.20/user/blocking-user/).
- New registries are available for [SWIFT](https://forgejo.org/docs/v1.20/user/packages/swift), [debian](https://forgejo.org/docs/v1.20/user/packages/debian), [RPM](https://forgejo.org/docs/v1.20/user/packages/rpm), [alpine](https://forgejo.org/docs/v1.20/user/packages/alpine), [Go](https://forgejo.org/docs/v1.20/user/packages/go) and [CRAN](https://forgejo.org/docs/v1.20/user/packages/cran).
- **API**
  - [Add admin API for email](https://codeberg.org/forgejo/forgejo/commit/d56bb7420184c0c2f451f4bcaa96c9b3b00c393d)
  - [Add admin API to rename a user](https://codeberg.org/forgejo/forgejo/commit/03591f0f95823a0b1dcca969d2a3ed505c7e6d73)
  - [Add login name and source id to admin user searching API](https://codeberg.org/forgejo/forgejo/commit/6f9cc617fcc42477dec5ccab83d06f0a96544403)
  - [Add missing units to create and edit repo API](https://codeberg.org/forgejo/forgejo/commit/574d8fe6d6675c8aa05e2b75fdbc01c009efd8be)
  - [Add API to manage issue dependencies](https://codeberg.org/forgejo/forgejo/commit/3cab9c6b0c050bfcb9f2f067e7dc1b0242875254)
  - [Add API for activity feeds](https://codeberg.org/forgejo/forgejo/commit/6b0df6d8da76d77a9b5c42dcfa78dbfe197fd56d)
  - [Add API for license templates](https://codeberg.org/forgejo/forgejo/commit/fb37eefa282543fd8ce63c361cd4cf0dfac9943c)
  - [Add API for gitignore templates](https://codeberg.org/forgejo/forgejo/commit/36a5d4c2f3b5670e5e921034cd5d25817534a6d4)
  - [Add API to upuload a file to an empty repository](https://codeberg.org/forgejo/forgejo/commit/cf465b472166ccf6d3e001e3043e4bf43e16e6b3)
  - [Allow for --not when listing the commits of a repo](https://codeberg.org/forgejo/forgejo/commit/f766b002938b5c81e343c81fda3c0669fa09809f)
  - [Add `files` and `verification` parameters to improve performances when listing the commits of a a repo](https://codeberg.org/forgejo/forgejo/commit/1dd83dbb917d55bd253001646d6743f247a4d98b)
  - [Allow for listing a single commit in a repository](https://codeberg.org/forgejo/forgejo/commit/5930ab5fdf7a970fcca3cd50b44cf1cacb615a54)
  - [Create a branch directly from commit on the create branch API](https://codeberg.org/forgejo/forgejo/commit/cd9a13ebb47d32f46b38439a524e3b2e0c619490)
  - [Add API for Label templates](https://codeberg.org/forgejo/forgejo/commit/25dc1556cd70b567a4920beb002a0addfbfd6ef2)
  - [Add API for changing/creating/deleting multiple files](https://codeberg.org/forgejo/forgejo/commit/275d4b7e3f4595206e5c4b1657d4f6d6969d9ce2)
- [Add support](https://codeberg.org/forgejo/forgejo/commit/58caf422e67c78f87327bc9b00f89083a2432940) for rendering [.livemd](https://livebook.dev/)
- [Issues and pull requests can be pinned](https://codeberg.org/forgejo/forgejo/commit/aaa109466350c531b9238a61115b2877daca57d3) and will show on top of the list of issues (or pull requests) and can be re-arranged by dragging them.

Read more [in the Forgejo v1.20.0-5 release notes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/RELEASE-NOTES.md#1-20-0-5) and be sure to review **all breaking changes** before upgrading.

### Markdown editor

before / after show how to switch

### Theming and custom templates

It is not supported, not documented.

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
