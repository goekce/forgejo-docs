---
title: 'Email Settings'
license: 'CC-BY-SA-4.0'
origin_url: 'https://codeberg.org/Codeberg/Documentation/src/commit/85d333f48badb27f8e4371263db3354f70836dfd/content/getting-started/email-settings.md'
---

By default, Forgejo will send relevant notifications to registered email accounts.

Learn more about how to **configure name and email in Git** by looking at the ["Configuring Git" man page](https://git-scm.com/docs/git-config).

## Configuring all notifications

By default, Forgejo will send notifications to the registered email addresses of any user account.

To change account notification preferences, go to [User settings](https://codeberg.org/user/settings/account) or manually access "User settings" by clicking on the menu button “Profile and Settings...” in the top-right corner of Forgejo. From this dropdown, click on Settings, then click on the Account tab.

In the section “Manage Email Addresses” select one of the following options from the drop-down menu for each email address registered with Forgejo:

| Option                      | Effect                                                                                                                    |
| :-------------------------- | :------------------------------------------------------------------------------------------------------------------------ |
| Enable email notifications  | Enables all notifications, except about the registered accounts own actions (default setting)                             |
| And your own notifications  | Enables all notifications, _including notifications about the registered accounts own actions_                            |
| Only email on mention       | Forgejo will only send an email to this address if the registered accounts username is mentioned in an issue or a comment |
| Disable email notifications | Forgejo will not send any emails to this address                                                                          |

When finished, press the button “Set Email Preference” to confirm the selection.

> **Note:**
> Disabling email notifications doesn't mean the registered account will stop receiving important messages from the Forgejo organization.

## Issue notifications

As soon as any account makes a comment on an issue, it's automatically subscribed to it. Unless email notifications are disabled for all email addresses associated to an account an email will be sent for every change and comment on subscribed issues.

Optionally check and modify issue subscription statuses under the “Notifications” section on the menu on the right side of the issue screen.

## Watching repositories

When a repository is watched (by clicking on the “Watch” button in a repository while logged-in) that account will subsequently begin receiving emails for every change (creation of issues, pull requests, comments, etc.) done in this repository.

To stop watching a repository, simply click on “Unwatch” in a repository.

To list all watched repositories, click the account menu button “Profile and Settings...” in the top-right corner of Forgejo and then click on "Subscriptions" in the dropdown and select the "Watching" tab.
