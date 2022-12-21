---
title: Forgejo monthly update - December 2022
publishDate: 2022-12-26
tags: ['news']
excerpt: Forgejo was announced 15 December 2022, here is how it happened.
---

The Forgejo monthly reports are meant to provide a high level update of what happened in Forgejo, for people who want to follow its progress from a distance. Fact checking is made easy with links to the issue trackers or chat rooms where the action happened: everything in Forgejo since its inception has been 100% transparent. Video conferences are also [organized monthly](https://codeberg.org/forgejo/meta/issues/36) for Forgejo community members to ask questions.

### Bootstrap

After [Gitea Ltd confirmed the takeover of the Gitea project](https://gitea-open-letter.coding.social/#gitea-ltd-confirms-its-takeover-of-the-gitea-project) on 30 October 2022, a group of people proposed that [Codeberg e.V.](https://docs.codeberg.org/getting-started/what-is-codeberg/#what-is-codeberg-e.v.%3F) should become the custodian of a fork of Gitea. The proposal was [accepted 16 November 2022](https://codeberg.org/forgejo/meta/issues/3#issuecomment-688648):

* Codeberg e.V. is in control of the domains and the trademarks (if any)
* Forgejo contributors are self-governed group of people (a "gremium" in the Codeberg e.V. parlance)
* The Codeberg e.V. general assembly reviews if Forgejo is aligned with its mission on a yearly basis, based on the monthly reports Forgejo publishes

The essential conditions for a fork to succeed were met and Forgejo was able to be bootstraped in a sustainable way:

* A well known and trusted organization agreed to support and use Forgejo
* A group of people with the right skills and stamina committed to provide a long term effort
* The strategy to create a soft fork was a good match for the Forgejo contributors workforce

It took another month for the bootstrap to complete and Forgejo was [announced 15 December 2022](https://forgejo.org/2022-12-15-hello-forgejo/).

### Development and Distribution

From a technical point of view, Forgejo is a [drop in replacement for Gitea](https://forgejo.org/download/): it can be used without any modification by simply replacing the Gitea binary (or container image).

The first technical work that was done was to replace the Drone release pipeline used by Gitea with a pipeline based on [Woodpecker CI](https://woodpecker-ci.org/). It produced a release candidate [for Forgejo 1.18.0-rc1-1](https://forgejo.org/releases/) and is ready for the 1.18 release that will include:

* binaries for GNU/Linux amd64, arm64 and armv6 (which can also be used on armv7)
* container images for amd64 and arm64, either running as root or rootless

It will include some [Forgejo branding changes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/CONTRIBUTING/WORKFLOW.md#branding) and default settings to [enhance privacy](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/CONTRIBUTING/WORKFLOW.md#privacy). And more importantly it provides a non technical feature: trust in a sustainable non profit community to further the interest of the general public.

The forge federation features is a focus of Forgejo. Although it is not ready to be released with version 1.18, active development started to [support ActivityPub and F3](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/CONTRIBUTING/WORKFLOW.md#federation-https-codeberg-org-forgejo-forgejo-issues-labels-79349).

### User Centric Roadmap

Within a few days dozens of [ideas for improving Forgejos](https://codeberg.org/forgejo/forgejo/issues?labels=78139) were submitted. They are the raw material from which a roadmap should emerge. It is not for GitHub or GitLab to unilaterally decide how software should be forged and what tools Free Software contributors need. It must be whatever the community collectively decides.

How can Forgejo go from an unsorted pile of ideas to a sensible roadmap? How can Forgejo have dreams that are big enough to inspire contributors and realistic enough to be implemented instead of lingering forever? The route Forgejo takes to solve that equation is a mix combining the [long term vision of Social Coding](https://coding.social/) and a method called "[User Research](https://jdittrich.github.io/userNeedResearchBook/)". The outcome of which should be a roadmap that is driven by the needs of the users, the interest of the general public, rather than what paying customers are most interested in in the short term or whatever is most profitable to shareholders at a given point in time.

A [repository was created](https://codeberg.org/forgejo/user-research) to bootstrap that effort. It requires a kind of skill that is rare but Forgejo is in a lucky position and [benefits from mentoring](https://codeberg.org/forgejo/meta/issues/20) and [past examples related to forge federation](https://lab.forgefriends.org/fedeproxy/ux/-/wikis/2021-06-user-research-report). Some Forgejo contributors also intend to participate in the [OSD devroom](https://discourse.opensourcedesign.net/t/fosdem-2023/3093) early 2023 during [FOSDEM](https://fosdem.org/2023/).

### Governance

The Forgejo [domains](https://codeberg.org/forgejo/meta/issues/41) are owned by [Codeberg e.V.](https://codeberg.org/Codeberg/org/src/branch/main/en/bylaws.md). Forgejo is therefore ultimately under the control of Codeberg e.V. and its governance. However, although Codeberg e.V. is committed to use and host Forgejo, it is expected that Forgejo defines its own governance.

The process to [define the governance](https://codeberg.org/forgejo/meta/issues/19) is in progress and expected to take weeks if not months. The first two meetings happened ([24 November](https://codeberg.org/forgejo/meta/issues/19#issuecomment-694460) and [10 December](https://codeberg.org/forgejo/meta/issues/19#issuecomment-711201)). Discussions followed to [define how decisions are proposed and enacted](https://codeberg.org/forgejo/meta/issues/19#issuecomment-722095).

While the governance is being defined, there was a need to establish an interim Forgejo governance for safeguarding credentials, enforcing the Code of Conduct and ensuring security vulnerabilities are handled responsibly for the Forgejo releases. All people with a role in the interim Forgejo governance pledge to resign as soon as the Forgejo governance is in place. The people and teams that are part of the interim governance are [listed publicly](https://codeberg.org/forgejo/meta/src/branch/readme/TEAMS.md).

### Branding

The support for theming in Gitea is brittle and rebranding is a challenge.

The easy part was the choice of the Forgejo name, which started [6 November](https://codeberg.org/forgejo/meta/issues/1) and took ten days, with multiple rounds of discussion. The forgejo.org domain was [then acquired](https://codeberg.org/forgejo/meta/issues/35) and [Codeberg e.V. has control over the registrar account](https://codeberg.org/forgejo/meta/issues/41#issuecomment-726673). A logo was then [created](https://codeberg.org/forgejo/meta/issues/23#issuecomment-693408) as well as [a mascot](https://codeberg.org/forgejo/meta/issues/56).

The more substantial work then started in [a dedicated branch](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/CONTRIBUTING/WORKFLOW.md#branding). The rebranding touches many areas and needs to be done in such a way that it is transparent for people upgrading from Gitea. It involves filenames, environment variables, configuration settings, web templates, ... Not only is it tedious, it is also subject to conflicts when rebasing from Gitea.

### Localization

The Gitea codebase is internationalized in a way that follows the expected standards. But the localization (i.e. the translations in various languages) relies on a proprietary service that has the translation community locked in. Since Forgejo is committed to exclusively use Free Software dependencies and services, it has to use an alternative.

Fortunately [Weblate](https://weblate.org/) is a quality self-hostable translation platform and an instance [is provided by Codeberg](https://translate.codeberg.org/). Intial work started in a [dedicated branch](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/CONTRIBUTING/WORKFLOW.md#internationalization-https-codeberg-org-forgejo-forgejo-issues-labels-82637), for the technical part.

The most difficult part will be to bootstrap a community of translator working on Weblate instead of the proprietary platform that Gitea depends on. Ideas on how to achieve that in an incremental way are [most welcome](https://codeberg.org/forgejo/meta/issues/72).

### Communication and Code of Conduct

As a new project Forgejo had to create new communication channels:

* a static website at https://forgejo.org built by a CI pipeline from [a repository](https://codeberg.org/Forgejo/website) for collaborative editing.
* a social account at https://floss.social/@forgejo where content is either published after a consensus is reached from the Forgejo community or signed by the author trusted with an access to the account.
* a [Matrix space](https://matrix.to/#/#forgejo:matrix.org) where the main room welcomes Forgejo users to answer any question they may have and development rooms where technical discussions happen between people actively working.
* all other communications happen on the forge itself, in a spirit of dogfooding. For instance, although it may be more convenient to use a forum such as Discourse for informal discussions or a task manager to organize the work, the issue tracker is used instead. 

All communication happens in public, transparently, so a newcomer can immediately get up to speed by reading the backlog. A [Code of Conduct](https://codeberg.org/forgejo/code-of-conduct) was adopted [very early on](https://codeberg.org/forgejo/meta/issues/13) and applies to all spaces under the responsibility of the Forgejo community. It is essential to create an inclusive environment where everyone can feel safe and a [Well Being](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/CONTRIBUTING/COC.md) is here to help if needed.

A particular effort was made when drafting the [Forgejo announcement](https://forgejo.org/2022-12-15-hello-forgejo/) and the [Codeberg blog post](https://blog.codeberg.org/codeberg-launches-forgejo.html) to explain that Forgejo is meant to reunite the community. It does not compete with Gitea, it builds upon it.

### Cooperation

If anything Forgejo is a cooperative effort involving people and organizations from various horizons, some of them united for the first time. Here are two stories that show that unique spirit in a different light. There are many others to be found in the [meta issue tracker](https://codeberg.org/forgejo/meta/issues).

#### The Codeberg members

After Gitea Ltd. published their second blog post and re-affirmed their control over the Gitea project, the decision to fork was made by a group of people far smaller than the Forgejo community is today. And they had a difficult task ahead of them: there is no established recipe to properly fork a project. It can be hard and sever all ties with the original project, which is what happened when LibreOffice and OpenOffice went their separate ways. Or it can be soft and find ways for the two projects that were once united to keep working together. It can be hostile and divide a community. Or it can be friendly and reunite a community shaken by an isolated event. A new organization can be created from scratch. Or the fork can be part of an existing organization.

A number of options were [drafted and discussed](https://codeberg.org/forgejo/meta/issues/3), all in public. Knowing that Gitea community members and even Gitea Ltd. shareholders were browsing those debates probably played a role in leaning towards a soft and friendly fork. And [a proposal was sent to Codeberg members](https://codeberg.org/forgejo/meta/issues/3#issuecomment-688648), kindly asking them to be the custodian of the project. After ten days of debate and consideration, the proposal was accepted and Forgejo started to build on that foundation.

It is easy to get enthusiastic when a new cooperation is born. It is extremely rare to see a combination that stands a good chance to last. The Codeberg members entrusted the Forgejo community with a light and strong commitment: report back to the general assembly to reassure all Codeberg members that it keeps going in the right direction. In return the Forgejo community trusts Codeberg e.V. to be the custodian one of the most precious assets a project can have: its domains.

#### The Gitea community

Despite good intentions it was impossible to know for sure that a cooperation would happen between the Forgejo and the community members that stayed with Gitea even after Gitea Ltd. established its control over the project. But it happened a few times and in particular when a [bug was discovered](https://codeberg.org/Codeberg/Community/issues/800) in the package registry. Codeberg e.V. runs the largest known instance and faces scaling problems that are not easily reproducible. It took a few weeks for Forgejo contributors to collect enough evidence and understand the root cause of the problem. And a Gitea community member took care of fixing the bug and backporting it so it could be installed on Codeberg.org.

### Sustainability

The ideal Free Software project is sustainable because it involves many independent individuals who have the means to work for the interest of the general public, in the long run. It is unhealthy when it relies heavily on overworked volunteers who eventually burn out. It is also unhealthy when it is exclusively under the control of a single for-profit organization that works for the benefit of its shareholders.

Forgejo is set to create a healthy balance that involves:

* A majority of independent volunteers who are in control of Forgejo via a governance that empowers them. They are representative of the general public and ultimately the only ones who legitimately to represent its interests.
* A minority of people who earn a living by implementing a roadmap co-created by the Forgejo community.

As of today there are just a handful of [people paid for their work](https://codeberg.org/forgejo/sustainability) and an order of magnitude more who volunteer. A grant application was [submitted December 1st](https://codeberg.org/forgejo/sustainability/issues/1) while [another is ongoing](https://forum.forgefriends.org/t/nlnet-grant-application-for-federation-in-gitea-deadline-august-1st-2022/823) and already funds some of the work towards forge federation.

It is unclear if Forgejo will manage to be sustainable while so many other Free Software projects struggle. But maybe it will because it does something unique: being transparent about its funding. Not translucent: transparent.
