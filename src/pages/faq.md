---
layout: '~/layouts/Markdown.astro'
publishDate: 'May 2023'
title: 'Forgejo FAQ'
---

For a FAQ on how Forgejo and Gitea are related, see the [dedicated comparison page](../compare/#faq).

## Where does the name come from?

**Forgejo** ([pronounced /forˈd͡ʒe.jo/](/static/forgejo.mp4)) is inspired by <i lang="eo">forĝejo</i>, the Esperanto word for forge.

## Who owns the Forgejo domains and trademarks?

The Forgejo domains are in the custody of the non-profit [Codeberg e.V.](https://codeberg.org).

At this point in time, we have not registered a trademark.

## Who is using Forgejo?

The vast majority of Forgejo's users are developers of free and open source software.
We maintain a [list of public instances](https://codeberg.org/forgejo-contrib/delightful-forgejo#public-instances).

Here are some other use cases that we have been made aware of:

- **Single-user instances** for personal repositories
- **Teachers and Instructors** that would like to teach practical applications of Git
- **Computer Artists** that identify with the [free culture movement](https://en.wikipedia.org/wiki/Free-culture_movement)
- **Associations, hackerspaces and non-profit organizations**
- **Small and middle-sized companies**
- **Hackathons**
- **Local Governments**

### What is 'Codeberg e.V.'?

[Codeberg](https://codeberg.org/Codeberg/org/src/branch/main/Imprint.md) is a non-profit association registered in Berlin, Germany.
The abbreviation **e.V.** stands for _eingetragener Verein_, which translates as 'registered association'.

[As defined by its Bylaws]](https://codeberg.org/Codeberg/org/src/branch/main/en/bylaws.md),
its goal is to "guarantee the openness and continued availability of free software".

We believe that our arrangement reinforces the security of our project,
as Forgejo has to abide by Codeberg's goals as well.

For more information, see [Codeberg's Documentation](https://docs.codeberg.org/getting-started/what-is-codeberg/#what-is-codeberg-e.v.).

## What is the difference between Forgejo and Gitea?

See [Comparison with Gitea](/compare).

### I'm sold. Are migrations from Gitea to Forgejo possible?

Upgrading to from Gitea [to Forgejo](/download/) is as easy as changing the URL from which they download releases.

Yes, because Forgejo includes all of Gitea. All commits made on [Gitea](https://github.com/go-gitea/gitea/) are also present in Forgejo.

## What is the governance of Forgejo?

Forgejo's governance is [collectively defined by its contributors](https://codeberg.org/forgejo/governance/src/branch/main/README.md).

Our public repositories show [how we receive and allocate money](https://codeberg.org/forgejo/sustainability), [how we want to evolve and what we need to do next](https://codeberg.org/forgejo/discussions/issues), [as well as how we turn these ideas into decisions](https://codeberg.org/forgejo/governance).
For less urgent conversations and real-time discussions, we maintain a [Matrix Space](https://matrix.to/#/#forgejo:matrix.org) that is open to everyone.

### Does Forgejo have a Code of Conduct?

**Yes.** The [Code of Conduct](https://codeberg.org/forgejo/code-of-conduct) applies to *all* spaces that the Forgejo project is responsible for.

The [Moderation Team](https://codeberg.org/forgejo/governance/src/branch/main/TEAMS.md#moderation) is the entity responsible for resolving conflicts.
Its decisions [are documented publicly](https://codeberg.org/forgejo/governance/issues?q=&type=all&labels=106732), while respecting the privacy of everyone involved.

## Is Forgejo sustainable? How is it funded?

Sustaining Free Software projects developed in the interest of the general public is an ongoing challenge.

Forgejo relies on a mixture of volunteer contributions, grants, donations and employee delegation to keep going.

In summary:
- [Codeberg e.V.](##what-is-codeberg-ev) acts as our fiscal sponsor. This helps us access additional funding opportunities.
- Forgejo's governance structures are independent of Codeberg's.
- We apply for grants that helps us [meet our own goals](#is-there-a-roadmap-for-forgejo) more efficiently.
- Individual contributors may accept [employment contracts](https://codeberg.org/forgejo/professional-services/issues).
- Forgejo reviews contributions made on behalf of a company, as long as the project's independence is not compromised.

More details are available on [Forgejo's repository dedicated to sustainability](https://codeberg.org/forgejo/sustainability).

## Is there a roadmap for Forgejo?

Our primary goal is implementing **forge federation** using [ForgeFed](https://forgefed.org/).
It is an extension of [ActivityPub](https://www.w3.org/TR/activitypub/).

We also work on a standardized repository format called [Friendly Forge Format](https://f3.forgefriends.org).
Such a standard would prevent situations that would prevent a maintainer from moving their repositories to another forge,
such as [Gitea](https://github.com/go-gitea/gitea/issues/1029#issuecomment-1476628749).

Apart from that, there are various contributors spend a lot of their time issuing improvements based on user feedback.
We have a [user research project](https://codeberg.org/forgejo/user-research) that should help us with building a more concrete roadmap.
If you are interested in participating, please [join the chat room](https://matrix.to/#/#forgejo-chat:matrix.org).

## Where can I report a security vulnerability?

Security issues are managed by [a team](/.well-known/security.txt) sharing the effort between Codeberg and Forgejo.
The security team is available at `security@forgejo.org` (GPG public key [1B638BDF10969D627926B8D9F585D0F99E1FB56F](https://keyoxide.org/security@forgejo.org)) and is tasked to identify, define, and respond to vulnerabilities.

## Is Forgejo licensed under AGPL?

No. The [license of Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/LICENSE) is MIT.
It was suggested to change the license to AGPL in order to prevent a takeover from a for-profit company.

We decided that the best way to prevent such a takeover was to have the Forgejo domains and trademarks in the custody of [Codeberg e.V](#what-is-codeberg-ev).

---

## Why are container images published with the 1.19 tag?

The **1.19** tag is set to be the latest patch release, starting with [1.19.0-2](https://codeberg.org/forgejo/-/packages/container/forgejo/1.19.0-2). **1.19** will then be equal to **1.19.1-0** when it is released and so on. It can conveniently be used for automated upgrades to the latest stable release.

## Why is there no latest tag for container images?

Because upgrading from **1.X** to **1.X+1** (for instance from **1.18** to **1.19**) requires a [manual operation and human verification](/docs/latest/admin/upgrade). However it is possible to use the **X.Y** tag (for instance **1.19**) to get the latest point release automatically.

## What are the names of the built-in Forgejo themes?

Forgejo introduces two new themes: light version named **forgejo-light** and a dark version named **forgejo-dark**. They are the default for a new installation but will need to be set explicitly if the `app.ini` file already has a custom list of themes. For instance, if it looks like this:

```
[ui]
THEMES = gitea-auto,gitea-light,gitea-dark
```

the **forgejo-auto**, **forgejo-light** and **forgejo-dark** can be added as follows:

```
[ui]
THEMES = forgejo-auto,forgejo-light,forgejo-dark,gitea-auto,gitea-light,gitea-dark
```

## Why are there no mentions of mssql in the documentation? Or Windows binaries?

Although the Forgejo codebase is known to be easy to built for Windows
and reliably run with a mssql database, there currently is no
expertise on either of those in the Forgejo community. Maintaining a
distribution targetting a given database and Operating System requires
someone to build and maintain the release pipeline, figure out the
root cause of bugs and fix them.
