# Actions Documentation Layout

An outline of the way i want to reorganize the actions documentation pages.
Each header is a page, the bullet points are items on the page.

## User

### User-side actions main page

- [x] Info about what Actions is, why it exists.
- [ ] Quick Start
- [ ] Warning about GitHub actions compatibility. Link to [page with details](#github-actions-differences).
- [ ] Explanation about runners, link to [runner instructions](#forgejo-runner-installation-guide).
- [ ] Explanation about workflow files, link to [workflow syntax](#basic-concepts).
- [ ] List alternate CI/CD systems, link to examples.

### Quick Start Guide

Quick start guide going through adding a runner and setting up a basic
workflow, with links to all the more advanced pages to easily learn more.

### Basic Concepts

Big page with all the basic concepts of workflows

- [ ] Basic syntax of workflow file, with example
- [ ] Actions
  - [ ] How to use
  - [ ] Different Types
- [ ] Automatic Token
- [ ] Expressions
- [ ] Secrets
- [ ] Variables

### Advanced Features

Page with all the more advanced concepts, for specific use-cases

- [ ] Publishing Artifacts
  - [ ] Using the Artifacts feature
  - [ ] Uploading to the package registry
- [ ] Caching
- [ ] Services

### Actions security features

- [ ] Explanation about the way workflows are/aren't trusted
- [ ] Pull request actions require moderating
- [ ] Secrets sharing

### Reference

- [ ] Context reference
- [ ] Workflow syntax reference

### GitHub Actions Differences

- [ ] Explanation that we strive for familiarity, not compatibility.
- [ ] List of differences.

### Glossary

A glossary.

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

Instructions for setting up a runner and connecting it to an instance.
