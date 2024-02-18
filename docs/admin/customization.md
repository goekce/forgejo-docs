---
title: 'Interface customization'
license: 'CC-BY-SA-4.0'
---

Forgejo currently has limited capabilities for customizing the user interface.

## Configurations and UI settings

Some settings are provided to customize the look and feel of the Forgejo user interface.

This includes the default theme, the name of your Forgejo instance, as well as the description that appears in Forgejo's homepage. A complete list of those settings can be found in the config cheat sheet:

- In the [UI section](../config-cheat-sheet/#ui-ui) and below.
- The `APP_NAME` setting in the [Overall section](../config-cheat-sheet/#overall-default)

They are documented and supported to be backward compatible between versions.

## Serving custom resources, logos and pages

If you would like to set a custom logo for your instance, serve custom files or modify pages shown by Forgejo (such as the homepage), please consult the [developer section on interface customization](../../developer/customization/) for more information.

When modifying `.tmpl` files, some basic knowledge on Forgejo's template syntax (as well as rudimentary knowledge of HTML/CSS) will be required.

It is also possible to customize Forgejo by modifying its source code and [compiling the changes](../../developer/from-source). Or by extracting and modifying the relevant files with the `forgejo embedded extract` CLI. However, these methods are considered as an internal detail and are **unsupported**, as changes that are not backwards compatible will be introduced without prior warning.
