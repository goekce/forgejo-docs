---
title: 'ADR: DDD for Federation'
license: 'CC-BY-SA-4.0'
---

## Status

WIP

## Context

With federation we introduced a topic independent to existing gitea. This will give us the chance to choose other architecture principles. One option we propose is DDD which will have advantages on testing, dependencies & maybe performance.

Discussion see: https://codeberg.org/forgejo/discussions/issues/179

## Decision

tbd

## Choices

### 1. Domain Driven Design in combination with Dependency Injection

Example can be found here: https://codeberg.org/forgejo/forgejo/pulls/4193

Some Statements for this solution:

1. Entities and value structs: they contain as much domain logic as possible.
2. Aggregates: they are atomary units in terms of persistence. This, however, has still some room for improvement :)
3. Interfaces for infrastructure: infrastructure is encapsulated from domain logic by interfaces. This allows unit testing in combination with mocks.
4. Service: services provide logic that does not belong to a single aggregate or entity, or is using infrastructure.
5. Poor man's dependency injection: services contain infrastructure implementations. This allows to differentiate composition of used infrastructure between production or test usage. This also has room for improvement, because we do not have an application context singleton (as in Spring Boot).
