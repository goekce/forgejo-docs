---
layout: '@layouts/Markdown.astro'
title: Download forgejo
---

## Binary for amd64 or [other architectures](https://codeberg.org/forgejo/forgejo/releases).

```bash
wget -O forgejo-1.18.0-rc0 https://codeberg.org/attachments/071b3f92-0b6b-45a3-aa3a-6c11ae7fc91e
chmod +x forgejo-1.18.0-rc0
gpg --keyserver keys.openpgp.org --recv EB114F5E6C0DC2BCDD183550A4B61A2DC5923710
wget -O forgejo-1.18.0-rc0.asc https://codeberg.org/attachments/06e0720d-4357-4516-9484-2d7c36673870
gpg --verify forgejo-1.18.0-rc0.asc forgejo-1.18.0-rc0
```

## [Container image](https://codeberg.org/forgejo/-/packages/container/forgejo/versions)

```bash
docker pull codeberg.org/forgejo/forgejo:1.18.0-rc0
```
