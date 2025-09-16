---
title: Forgejo Actions | Advanced features
license: 'CC-BY-SA-4.0'
---

This page covers the more advanced features of Forgejo Actions.

## Artifacts

`Artifacts` let you persist data after a job has completed. An artifact is a file or collection of files produced during a workflow run.

This has two main uses:

- Storing non-permanent data after a workflow finishes, like test results.
- Storing data generated in one job, so another job later in the same workflow can use it.

Artifacts expire after a delay of 90 days by default, but this may be changed by the instance admin.

The artifacts created by a workflow can be downloaded from the web
interface that shows the the details of the jobs for a workflow.

![download artifacts](../../_images/user/actions/actions-download-artifact.png)

[Check out the example](https://code.forgejo.org/forgejo/end-to-end/src/branch/main/actions/example-artifacts/.forgejo/workflows)
based on the [upload-artifact](https://code.forgejo.org/actions/upload-artifact) action and
the [download-artifact](https://code.forgejo.org/actions/download-artifact) action.

> **NOTE:** the name of an artifact is limited to 255 characters.

## Uploading to a package registry

Forgejo offers built-in [package registries](../../packages/). You can use these to publish packages for various package managers, or just [generic](../../packages/generic) build output.

## Cache

You can use the `Cache` to reuse commonly used files from previous workflow runs, like package downloads or intermediary build results.

Some Actions will automatically use the cache. For
instance the [setup-go](https://code.forgejo.org/actions/setup-go) action will do that by default to save downloading and compiling packages found in `go.mod`.

It is also possible to explicitly control what is cached (and when)
by using the [actions/cache](https://code.forgejo.org/actions/cache) action.
Caching makes no guarantees that a cache will be populated, even when two
`jobs` are run in sequence. If you want to reliably exchange information
between `jobs`, see [`artifacts`](#artifacts).

See also the [set of examples](https://code.forgejo.org/forgejo/end-to-end/src/branch/main/actions/example-cache/.forgejo/workflows/).

> **NOTE:** [actions/cache](https://code.forgejo.org/actions/cache) will use `zstd` if present when compressing files to be sent to the cache. It is faster than the default compression. A container which does not have `zstd` installed _will not_ be able to decompress the cache and will continue without. In general it is recommended to ensure that if you're using `zstd` in one place in your project, you use it everywhere.

> **NOTE:** if the runner is not configured to provide a cache, [actions/cache](https://code.forgejo.org/actions/cache) will fail with the following error: `Cache action is only supported on GHES version >= 3.5`.

## Services

PostgreSQL, MariaDB and other services can be run from container images with something similar to the following. See also the [set of examples](https://code.forgejo.org/forgejo/end-to-end/src/branch/main/actions/example-service/.forgejo/workflows/).

```yaml
job:
  my-job:
    runs-on: docker
    services:
      pgsql:
        image: postgres:15
        env:
          POSTGRES_DB: test
          POSTGRES_PASSWORD: postgres
    ...
```

A container with the specified `image:` is run before the job starts and is terminated when it completes. The job can address the service using its name, in this case `pgsql`.

The IP address of `pgsql` is on the same [network](https://docs.docker.com/engine/reference/commandline/network/) as the container running the **steps** and there is no need for port binding. The `postgres:15` image exposes the PostgreSQL port 5432 and a client will be able to connect as [shown in this example](https://code.forgejo.org/forgejo/end-to-end/src/branch/main/actions/example-service/.forgejo/workflows/test.yml).

> **NOTE:** services are only supported with the `docker` backend, not with the `lxc` backend.

> **NOTE:** services require [`[container].network`](../../../admin/actions/runner-installation/#configuration) to be empty so that a new network can be temporarily created to connect the container running the workflow with the services.

### services.<service_name>.image

The location of the container image to run.

### services.<service_name>.env

Key/value pairs injected in the environment when running the container, equivalent to [--env](https://docs.docker.com/engine/reference/commandline/run/).

### services.<service_name>.cmd

A list of command and arguments, equivalent to [[COMMAND] [ARG...]](https://docs.docker.com/engine/reference/commandline/run/).

### services.<service_name>.options

A string of the following additional options, as documented [docker run](https://docs.docker.com/engine/reference/commandline/run/).

- `--volume`
- `--tmpfs`
- `--hostname`
- `--health-cmd`
- `--health-interval`
- `--health-retries`
- `--health-timeout`
- `--health-start-period`
- `--no-healthcheck`

> **NOTE:** the `--volume` option is restricted to a allowlist of volumes configured in the runner executing the task. See the [Forgejo runner installation guide](../../../admin/actions/runner-installation/#configuration) for more information.

### services.<service_name>.credentials

#### services.<service_name>.credentials.username

The username to authenticate with the registry where the image is located.

#### services.<service_name>.credentials.password

The password or access token to authenticate with the registry where the image is located.

## Running workflows locally

The `forgejo-runner exec` command can be used to run workflows locally
for debug purposes. It has limited capabilities and if the features it
provides are not enough, it is possible to run a local Forgejo
instance, register a runner and debug locally with a fully functional
environment.

```sh
Run workflow locally.

Usage:
  forgejo-runner exec [flags]

Flags:
  -d, --debug                            enable debug log.
      --default-actions-url string       Defines the default base url of the action. (default "https://data.forgejo.org")
  -C, --directory string                 working directory. (default ".")
      --env stringArray                  env to make available to actions with optional value (e.g. --env myenv=foo or --env myenv).
      --env-file string                  environment file to read and use as env in the containers. (default ".env")
  -E, --event string                     run a event name (e.g push, pull_request, ...).
  -h, --help                             help for exec
  -i, --image string                     Docker image to use. (default "node:20-bookworm")
  -j, --job string                       run a specific job ID.
  -s, --secret stringArray               secret to make available to actions with optional value (e.g. -s mysecret=foo or -s mysecret).
      --var stringArray                  variable to make available to actions with optional value (e.g. --var myvar=foo or --var myvar).
  -W, --workflows string                 path to workflow file (e.g. mytestworkflow.yml) or directory containing workflows with a `yml` or `yaml` extension. (default "./.forgejo/workflows/")

Global Flags:
  -c, --config string   Config file path
```

> **NOTE:** the options that are available but not documented here are not supported and should not be used.

The contexts that are normally available when a workflow is run from a
Forgejo instance will only be partially populated (e.g. most notably
the event payload).

When running from within the checkout of a repository, an effort is
made to populate some variables. For instance:

- `FORGEJO_REPOSITORY` and `FORGEJO_REPOSITORY_OWNER` are populated by
  parsing the `origin` remote. Note however that it will fail to be set correctly
  unless the scheme is http or https.
- `FORGEJO_SHA` is set from the SHA of the HEAD.
- `FORGEJO_REF` is set to the currently checkout branch (e.g. `refs/heads/my-branch`)
