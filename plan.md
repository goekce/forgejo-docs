# Actions Documentation Layout

An outline of the way i want to reorganize the actions documentation pages.
Each header is a page, the bullet points are items on the page.

## User

### User-side actions main page

- [x] Info about what Actions is, why it exists.
- [x] Quick Start
- [x] Explanation about workflow files, link to [workflow syntax](#basic-concepts).
- [x] Explanation about runners, link to [runner instructions](#forgejo-runner-installation-guide).
- [x] Warning about GitHub actions compatibility. Link to [page with details](#github-actions-differences).
- [x] List alternate CI/CD systems, link to examples.

### Quick Start Guide

- [x] Quick start guide going through adding a runner and setting up a basic workflow, with links to all the more advanced pages to easily learn more.

### Basic Concepts

Big page with all the basic concepts of workflows

- [x] Basic syntax of workflow file, with example
- [x] Expressions
- [x] Secrets
- [x] Variables
- [x] Automatic Token
- [x] Actions
  - [x] How to use
  - [x] Different Types

### Advanced Features

Page with all the more advanced concepts, for specific use-cases

- [x] Publishing Artifacts
- [x] Uploading to the package registry
- [x] Caching
- [x] Services

### Actions security features

- [x] Explanation about the way workflows are/aren't trusted
- [x] Pull request actions require moderating
- [x] Secrets sharing

### Actions guide

- [x] How do actions work
  - [x] Which kinds
- [x] How do you make your own

### Workflow reference

- [x] Workflow syntax reference
- [x] Context reference

### GitHub Actions Differences

- [ ] Explanation that we strive for familiarity, not compatibility.
- [ ] List of differences.

### Glossary

- [ ] A glossary.

## Admin

### Actions admin guide

Instructions for enabling Actions and other instance-wide settings.

- [ ] Settings
  - [ ] Default Actions URL
  - [ ] Disabling/Enabling
  - [ ] Storage
- [ ] Forgejo Runner
  - [ ] Pointer to [installation guide](#forgejo-runner-installation-guide)
- [ ] Labels

### Forgejo Runner installation guide

- [x] Instructions for setting up a runner and connecting it to an instance.
