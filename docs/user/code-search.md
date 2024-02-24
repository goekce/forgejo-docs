---
title: 'Code Search'
license: 'CC-BY-SA-4.0'
---

Forgejo supports code search through an indexer and `git-grep` as a fallback when [`REPO_INDEXER_ENABLED`](admin/config-cheatsheet#indexer-indexer) is disabled.

# git-grep

If `REPO_INDEXER_ENABLED: false`, a basic code search limited within a single repository and uses [`git-grep`](https://git-scm.com/docs/git-grep) under the hood.

Currently, only fixed strings are supported and any case differences are ignored. The result contains the matched line along with a single line before and after the match and the query is executed at the `HEAD` of the repository.

# Indexer

For advanced search queries and searching across an entire organisation or instance, `REPO_INDEXER_ENABLED: true` enables code search via bleve/elasticsearch.