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
- **New markdown editor**: the editor used when creating issues, adding comments, etc. is now [GitHub markdown](https://github.com/github/markdown-toolbar-element).
- \*_User profile_: the Forgejo home page for a user [can now be a Markdown file](https://codeberg.org/forgejo/forgejo/commit/c090f87a8db5b51e0aa9c7278b38ddc862c048ac) instead of the list of repositories they own.
- **[Blocking users](/docs/v1.20/user/blocking-user/)** is a new self-moderation tool a user or an organization can use to prevent users from interacting with the repositories they own.
- New registries are available for [SWIFT](https://forgejo.org/docs/v1.20/user/packages/swift), [debian](https://forgejo.org/docs/v1.20/user/packages/debian), [RPM](https://forgejo.org/docs/v1.20/user/packages/rpm), [alpine](https://forgejo.org/docs/v1.20/user/packages/alpine), [Go](https://forgejo.org/docs/v1.20/user/packages/go) and [CRAN](https://forgejo.org/docs/v1.20/user/packages/cran).
- **New API endpoints** including [email](https://codeberg.org/forgejo/forgejo/commit/d56bb7420184c0c2f451f4bcaa96c9b3b00c393d), [renaming a user](https://codeberg.org/forgejo/forgejo/commit/03591f0f95823a0b1dcca969d2a3ed505c7e6d73), [issue dependencies management](https://codeberg.org/forgejo/forgejo/commit/3cab9c6b0c050bfcb9f2f067e7dc1b0242875254), [activity feeds](https://codeberg.org/forgejo/forgejo/commit/6b0df6d8da76d77a9b5c42dcfa78dbfe197fd56d), [license templates](https://codeberg.org/forgejo/forgejo/commit/fb37eefa282543fd8ce63c361cd4cf0dfac9943c), [gitignore templates](https://codeberg.org/forgejo/forgejo/commit/36a5d4c2f3b5670e5e921034cd5d25817534a6d4), [uploading files to an empty repository](https://codeberg.org/forgejo/forgejo/commit/cf465b472166ccf6d3e001e3043e4bf43e16e6b3), [creating a branch directly from commit](https://codeberg.org/forgejo/forgejo/commit/cd9a13ebb47d32f46b38439a524e3b2e0c619490), [label templates](https://codeberg.org/forgejo/forgejo/commit/25dc1556cd70b567a4920beb002a0addfbfd6ef2), [changing/creating/deleting multiple files](https://codeberg.org/forgejo/forgejo/commit/275d4b7e3f4595206e5c4b1657d4f6d6969d9ce2).
- **[Pinned issues](https://codeberg.org/forgejo/forgejo/commit/aaa109466350c531b9238a61115b2877daca57d3)**: and pull requests will show on top of the list.

Read more [in the Forgejo v1.20.0-5 release notes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/RELEASE-NOTES.md#1-20-0-5) and be sure to review **all breaking changes** before upgrading.

### Pin issues

[Issues and pull requests can be pinned](https://codeberg.org/forgejo/forgejo/commit/aaa109466350c531b9238a61115b2877daca57d3) and will show on top of the list of issues (or pull requests). They can be re-arranged by dragging them.

![Profile page](../images/2023-07-pin-step1.png)

### User profile

By default the profile page of a user is the list of repositories they
own. It is possible to customized it with a short description that
shows to the left, under their avatar. It can now be customized with a
markdown file that is displayed instead of the list of repositories.

![Profile page](../images/2023-07-profile-step1.png)

It uses the `README.md` file from the `.profile` repository of the
user, if it exists.

![Profile page](../images/2023-07-profile-step2.png)

> **NOTE:** if a the `.profile` repository is private the `README.md`

    they contain will be displayed publicly. It is **strongly
    recommended** to verify no such repository exist in a given
    instance before upgrading.

- User profile customization with a Markdown file](https://codeberg.org/forgejo/forgejo/commit/c090f87a8db5b51e0aa9c7278b38ddc862c048ac)
  The profile page of a user is rendered using the `README.md` file of the `.profile` repository, if it exists. It is a
  breaking change because it will display the .profile/README.md of a pre-existing repository, private or not.

### New markdown editor

The web editor used when creating issues, adding comments,
etc. [changed](https://codeberg.org/forgejo/forgejo/commit/5cc0801de90d16b4d528e62de11c9b525be5d122)
from [EasyMDE](https://github.com/Ionaru/easy-markdown-editor) to
[GitHub
markdown](https://github.com/github/markdown-toolbar-element). To help
with the transition it is still possible to switch back to using
EasyMDE using the double arrow button in the menubar.

![GitHub markdown editor](../images/2023-07-markdown-step1.png)

This new markdown editor does not provide an WYSIWIG features. As
[shown in the
demo](https://github.github.com/markdown-toolbar-element/examples/) it
is a helper for users who are not familiar with
[markdown](https://en.wikipedia.org/wiki/Markdown).

![GitHub markdown example](../images/2023-07-markdown-step3.png)

Want to add a bullet list? Click on the bullet list menu item and see
that a star is inserted for you. Select a word and click the bold
button so it is surrounded by two stars. Nothing fancier. By
comparison the
[EasyMDE](https://github.com/Ionaru/easy-markdown-editor) editor has
more features such as showing in bold the word that is surrounded by two stars.

![EasyMDE editor](../images/2023-07-markdown-step2.png)

Unfortunately it is no longer actively maintained and has long
standing bugs.

### Blocking users

On large Forgejo instances with tenths of thousands of users it may be
challenging for the the moderation team to properly address all
requests. The most common one being a malicious user spaming issues
with advertisements or unwanted noise. It will be immediately noticed
by the repository owner and it may take a while for the moderation
team to properly address the issue.

The owner of a repository or an organization can now block user as
soon as they notice an undesirable interaction. When they go to the
profile page of the user, a new **Block** button shows on the left
hand side.

![Block button on user profile](../images/2023-07-block-step1.png)

After confirmation the user will be added to the list of blocked user.

![Blocking a user confirmation](../images/2023-07-block-step1.png)

From the **Blocked user** tab in their profile, the user can review
them and unblock them when the moderation team had a chance to explain
the issue and heal the relationship between them.

![List of blocked users](../images/2023-07-block-step2.png)

The user being blocked is not notified and does not see any difference
until they try to participate in a repository that is owned by the
user blocking them. Their action will fail with a message informing
them they have been blocked.

![Forbiden interaction from the point of view of the blocked user](../images/2023-07-block-step3.png)

[Read more about blocking users](/docs/v1.20/user/blocking-user/).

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
