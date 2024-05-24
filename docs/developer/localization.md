---
title: Localization
license: 'CC-BY-SA-4.0'
---

Forgejo is translated via Weblate - libre web-based translation platform.

## Translating via Weblate

The Weblate project of Forgejo localization is publicly available at [Codeberg Translate](https://translate.codeberg.org/projects/forgejo/forgejo/) Weblate instance.

### Translation guidelines

1. Please only suggest changes that will benefit all potential users of the translation. Do not suggest changes that will only make the translation better in cases specific to you or your Forgejo instance. Instead you can customize your instance separately from Forgejo upstream.
2. Try to keep the translation beginner-friendly.
3. Remember that you're not obligated to do the translation. If you're unsure about translation, feel free to leave it for somebody else to translate later.

### Discovering the translation

Go to the [Project](https://translate.codeberg.org/projects/forgejo/forgejo/) page. You'll see the list of languages that are currently available for translation. Click on your language.

From the language page you can browse all translation strings, as well as untranslated, unfinished and failing ones.

### Suggesting changes

You can suggest changes and additions to the existing translation anonymously: find the string for which you want to suggest a change, type your change in, and click "Suggest". Your change will be checked before being accepted. Most contributors are volunteers, this can take a while.

### Making direct changes, accepting suggestions

Making direct changes requires a [Codeberg](https://codeberg.org/) account. Use it to log into [Codeberg Translate](https://translate.codeberg.org/).

If the string is not translated or approved, you can edit it and use the "Save" button to save the change. You can also apply existing suggestions by clicking the checkmark icon, or reject, optionally specifying the rejection reason.

If the string is translated and approved, it can only be changed by a Forgejo Localization team member, but everyone else is still able suggest changes.

To protect the existing translations from vandalism, all strings imported from Gitea were automatically marked as approved.

### Adding a new language

If your language is not available in the language list, you must add first it before translating.

To add a new language, go to the [page for starting new translation](https://translate.codeberg.org/new-lang/forgejo/forgejo/), select your language and click "Start new translation".

### Email Privacy

By default, Weblate will use your primary email address for your contributions. If you want to adjust this behavior, go to [Weblate settings - Account](https://translate.codeberg.org/accounts/profile/#account) and select a different email under "Commit email" section. You can select `@users.noreply.translate.codeberg.org` address to avoid using any real email address.

## Discussing the translation

Ask questions, clarify string meaning, report vandalism and suggest changes to source strings in [Matrix room](https://matrix.to/#/#forgejo-localization:matrix.org) or [issues](https://codeberg.org/forgejo/forgejo/issues). For this you don't need to be a member of the Localization team.

## Joining the Localization Team

Any [Codeberg Translate](https://translate.codeberg.org) user is able to suggest translations, translate new strings, add comments and discuss existing translations with our **Localization Team**.

If you would like to maintain the translation, you can join the **Localization Team** as a contributor by sending us an application.

However, before doing that, we recommend that you work on the translation on your own before applying. This will allow you to get used to the workflow and collaborating with other people. As a joined contributor, you will be able to approve your own suggestions later.

### Applying

In order to become a member of the team, you must apply by opening a new issue at [forgejo/governance](https://codeberg.org/forgejo/governance) repository. See [previous applications](https://codeberg.org/forgejo/governance/issues?q=application+to+the+localization+team&state=closed) for inspiration.

In your application message, please state the following:

- your motivation for becoming a member
- your experience at translating other projects and using Weblate. e.g. link(s) to your public translation profile(s) or contributions

The application process will take approximately two weeks (or more) to complete.

### Responsibilities

Becoming a part of any of our teams comes with a couple of responsibilities:

- You must act in accordance to our [Code of Conduct](https://codeberg.org/forgejo/code-of-conduct).
- You must act in accordance to all other rules and process that Forgejo agrees on through [its decision making process](https://codeberg.org/forgejo-contrib/governance/src/branch/main/DECISION-MAKING.md). We explicitly invite to participate.

Your translations should aim to target people of different backgrounds in your locale, and not just yourself.

As text is subjective, this is simply a goal that you should strive for and not a requirement. However, we expect that you remain receptive to feedback from your fellow contributors.

## Troubleshooting

If you have problems using Weblate, there are multiple support channels available:

- [Weblate documentation](https://docs.weblate.org)
- [Weblate issues](https://github.com/WeblateOrg/weblate/issues)
- [Codeberg Translate chat room](https://matrix.to/#/#codeberg-translate:bubu1.eu)
- [Codeberg community issues](https://codeberg.org/Codeberg/Community/issues)
