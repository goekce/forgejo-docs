---
title: Base localization
license: 'CC-BY-SA-4.0'
---

Forgejo base localization is English. This means that all translations are derived from it.

## Managing strings

English localization strings are stored in the file `options/locale/locale_en-US.ini`. Strings are [translated](../localization) using a Weblate instance provided by Codeberg, [Codeberg Translate](https://translate.codeberg.org) and string management is partially done using that platform.

### Adding new strings

When a new string needs to be added to Forgejo, it must be added to the base language for it to be picked up by Weblate. This can be done by modifying `options/locale/locale_en-US.ini` and sending a Pull Request to the [Forgejo repository](https://codeberg.org/forgejo/forgejo).

Optionally, if the author knows other languages, string translations for other languages can be added so that they won't need to be translated for those languages after the Pull Request is merged. However, this is not necessary, as the translation of the new strings can be delegated to the translators at Weblate.

### Modifying existing strings

When a string key needs to be modified, it must be mass-changed for all languages into which the string has already been translated, so that existing translations aren't lost.

### Deleting strings

When a string needs to be deleted, it should only be deleted for the base language. Weblate will automatically delete strings for other languages after the Pull Request gets merged.

## Localization style

### Capitalization.

- All strings should have regular capitalization. Headers, labels, buttons and such should start with a capital letter.
- Only names, product names and such should be capitalized after that.
- Forgejo-specific measurement units should not be capitalized.

| Context | ❌ Bad                                 | ✅ Good                                |
| ------- | -------------------------------------- | -------------------------------------- |
| Button  | star                                   | Star                                   |
| Header  | Manage Organizations                   | Manage organizations                   |
| Option  | Use Custom Avatar                      | Use custom avatar                      |
| Button  | Add Cleanup Rule                       | Add cleanup rule                       |
| Label   | Integrate matrix into your repository. | Integrate Matrix into your repository. |
| Label   | %s Commits                             | %s commits                             |
| Label   | git service                            | Git service                            |
| Any     | forgejo                                | Forgejo                                |
