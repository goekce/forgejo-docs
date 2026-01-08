---
title: 'Forgejo Actions | GitHub Actions'
license: 'CC-BY-SA-4.0'
---

If you are familiar with GitHub Actions, you'll likely recognize many things in Forgejo Actions. Forgejo Actions is designed to be familiar to users of GitHub Actions, but it is **not designed to be compatible**.

## Familiarity instead of compatibility

Forgejo Actions is built on top of several existing technologies that were built to emulate GitHub Actions. For this reason, Forgejo Actions will seem very similar to GitHub Actions. Many features are (nearly) identical: workflows defined by YAML files in the repository, a swarm of runners executing actions inside docker containers, the ability to reuse workflows with Actions.

However, GitHub has different constraints when designing GitHub Actions. Because of this, they are able to add some features that are not a great fit for Forgejo Actions. On the other hand, Forgejo Actions has some features that GitHub Actions doesn't have, like running workflows in LXC containers.

Overall, many features from GitHub Actions translate one-to-one to Forgejo Actions. It is mostly the small differences that mean we can't claim to be 100% compatible. These small things are also usually the most difficult and least useful for our users to implement. And, since GitHub continues development on GitHub Actions, keeping up with all the changes would be impractical.

For all of these reasons, Forgejo Actions strives for _familiarity_ instead of _compatibility_. We want users of GitHub actions to feel familiar using Forgejo Actions, even if there are some small changes here and there. Workflows should work with some minimal changes.

If there is a feature you are missing, you are welcome to [discuss it](https://code.forgejo.org/forgejo/runner/issues), but keep in mind this philosophy.

## Known list of differences

> This list may be incomplete. If you find a notable difference, you can [edit this page](https://codeberg.org/forgejo/docs/src/branch/next/docs/user/actions/github-actions.md).

- The default environment is very different. Most Forgejo Runners use a Debian bookworm image with just node.js by default, while GitHub uses a larger `ubuntu` image.
- Some keys in the `github` context are missing.
- Certain subkeys on the `job` key in workflow files are ignored, like `permissions`, and `continue-on-error`.
- Permissions behave like on GitHub before [permissions control was added in 2021](https://github.blog/changelog/2021-04-20-github-actions-control-permissions-for-github_token/) and [default permissions for new repositories were changed to read-only in 2023](https://github.blog/changelog/2023-02-02-github-actions-updating-the-default-github_token-permissions-to-read-only/). The automatically-generated `FORGEJO_TOKEN` secret has full read/write permissions for all workflows except those triggered by the `pull_request` event for a pull request from a forked repository. For that case, the token has read permissions only. The `permissions` key is not implemented in Forgejo at any level, and there are no repository- or organization-level controls over token permissions.
- There are no repository or organization-level settings to require approval before a pull request workflow will run on pull requests from external contributors, or restrict which actions and reusable workflows can be used, or disable actions entirely for the repository or organization.
