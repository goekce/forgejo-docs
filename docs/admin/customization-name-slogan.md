---
title: 'Instance name and slogan'
license: 'CC-BY-SA-4.0'
---

The name of a Forgejo instance can be easily changed to be more unique, making it easier for others to understand it's purpose.

The [Overall config section](../config-cheat-sheet/#overall-default) lists configuration options related to the name and slogan of the instance:

The main one is `APP_NAME` which can be used to change the name of the instance.

```ini
APP_NAME = Instance name
```

Additionally, `APP_SLOGAN` can be used to add a slogan which will be displayed on some pages, and `APP_DISPLAY_NAME_FORMAT` can be used to tweak how the full name looks like:

```ini
APP_SLOGAN = Beyond coding. We forge ahead.
APP_DISPLAY_NAME_FORMAT = {APP_NAME} — {APP_SLOGAN}
```

The resulting full name will be:

```
Instance name — Beyond coding. We forge ahead.
```

_Note_: for compatibility reasons by default `APP_NAME` contains the full name with a slogan and the additional options are unused.

_Idea_: display name format can be used for more than just changing the character between the name and the slogan. Have fun!

```ini
APP_DISPLAY_NAME_FORMAT = <!-- {APP_NAME} :: {APP_SLOGAN} -->
APP_DISPLAY_NAME_FORMAT = { '{APP_NAME}': "{APP_SLOGAN}" }
```
