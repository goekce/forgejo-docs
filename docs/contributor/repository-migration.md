---
title: Repository Migration
license: 'CC-BY-SA-4.0'
---

The [sequence diagrams](https://en.wikipedia.org/wiki/Sequence_diagram) below show the different go packages in the top and bottom boxes and their functions within. You can find the relevant code mostly in the services/migrations folder. The arrows are to be read in sequence from top to bottom, while the description of each arrow shows the function and its simplified signature.

The diagrams were made with mermaid.js, you can find the documentation [here](https://mermaid.js.org/syntax/sequenceDiagram.html#loops).

## Basic sequence for getting comments from github

Reference this diagram if you need a basic overview of how the packages in services/migrations are connected and how PR/Issue comments are filtered based on migration options.

![diagram](../_mermaid/_images/developer/repo-migration-issue-index-1.svg)

## Basic sequence for getting issue comments from gitea

This diagram should give you a sense of how issue comments are acquired using the gitea sdk from within the gitea_downloader. Be aware that we do not own code.gitea.io/sdk/gitea.

![diagram](../_mermaid/_images/developer/repo-migration-gitea-comments-1.svg)
