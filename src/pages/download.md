---
layout: '@layouts/Markdown.astro'
title: Download forgejo
---

## Binary for amd64 or [other architectures](https://codeberg.org/forgejo/forgejo/releases).

```bash
wget -O forgejo-1.18.0-rc1 https://codeberg.org/attachments/ee9bbe53-4a59-4127-b802-929b1831d451
chmod u+x forgejo-1.18.0-rc1
gpg --keyserver keys.openpgp.org --recv EB114F5E6C0DC2BCDD183550A4B61A2DC5923710
wget -O forgejo-1.18.0-rc1.asc https://codeberg.org/attachments/e16d14c1-382f-4fad-a41e-f2718d7c7a1f
gpg --verify forgejo-1.18.0-rc1.asc forgejo-1.18.0-rc1
```

## [Container image](https://codeberg.org/forgejo/-/packages/container/forgejo/versions)

```bash
docker pull codeberg.org/forgejo/forgejo:1.18.0-rc1
```
