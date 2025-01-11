---
title: 'Theme customization'
license: 'CC-BY-SA-4.0'
---

Instance users are free to choose interface themes, but the admins are in control of which theme is the default one and which ones are available to the users. It is even possible to have custom themes!

Themes and other UI customization options can be found in the [UI section](../config-cheat-sheet/#ui-ui) of the config cheat sheet.

## Changing the default theme

The default theme is `forgejo-auto`. It can be changed via the `DEFAULT_THEME` option of the config like so:

```ini
[ui]
DEFAULT_THEME = forgejo-dark
```

## Changing the list of available themes

The list of themes that are available to the users can be modified using the `THEMES` option. You can add or remove themes from here, but make sure to keep the default one in the list!

```ini
[ui]
THEMES = forgejo-auto, forgejo-auto-tritanopia, ...
```

## Adding a custom theme

**Warning:** the features such as serving custom files and themes impose an additional maintenance burden on administrators and are not well supported, meaning that they're likely to break, possibly without any warning.

**Warning:** custom themes are easy to add, but much less easy to remove. The theme preference is stored in the database for each user's account. If the theme becomes unavailalbe, there's no fallback and the user will see white interface without colors.

## Creating a custom theme

**Warning:** custom themes are uneasy to maintain because of frequent changes to the UI.
