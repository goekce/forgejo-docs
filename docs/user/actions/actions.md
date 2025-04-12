---
title: Forgejo Actions | Using Actions
license: 'CC-BY-SA-4.0'
---

When using Forgejo Actions CI you may find yourself repeatedly wanting to do the same thing in different workflows. For example, many workflows start by checking out the contents of their repository. To avoid repeating yourself, you can use an `Action`. An Action is like a function in a programming language. It is a procedure you can call with some inputs which will perform a specific task.

## Using Actions

For example, to check out the contents of the repository you can use the [`actions/checkout`](https://code.forgejo.org/actions/checkout) action. To use it, add the following step to a job in your workflow:

```yaml
- name: Check out the repository
  uses: actions/checkout@v4
```

This specifies that this step `uses` the action `actions/checkout`, version `v4`.

An action like `actions/checkout@v4` will be prefixed with the `DEFAULT_ACTIONS_URL` ([https://data.forgejo.org/] by default) and checked out like a git repository. `v4` is the branch that will be checked out. You can also manually specify the fully qualified URL like this: `uses: https://data.forgejo.org/actions/checkout@v4`.

The `DEFAULT_ACTIONS_URL` is set by your instance administrator. Because it may change at any time, **it is strongly recommended to use fully qualified URLs**.

You can also load an action from a local directory instead of a remote repository. This is called a [local action](#local-actions).

### Action inputs

An Action can have parameters, called `input`s. You can usually read which inputs an action has in its README. To specify the inputs for an action, you can use the `with` key like so:

```yaml
- name: Check out the repository
  uses: actions/checkout@v4
  with:
    ref: my-feature-branch
    path: some/subdirectory
    show-progress: true
```

### Action dependencies

Since Actions are simply scripts run in your CI workflow, they usually have dependencies. For example, the `actions/checkout` action depends on NodeJS. If it is not present the action will fail. When using non-standard container images it is important to check that the required dependencies are present. If they are not you can try these fixes:

- Find a container image that does have the dependencies pre-installed.
- Install the dependencies _during_ the workflow, by using a package manager.
- Find an alternative action that doesn't have the dependencies.

### Local actions

If an action's `uses` statement starts with `./` it will be loaded from the specified local directory, instead of being cloned from a remote repository. The layout and content of the actions directory will be exactly the same as with a remote action.

[Take a look at the example](https://code.forgejo.org/forgejo/end-to-end/src/branch/main/actions/example-local-action/).

## Creating your own actions

It is fairly simple to create your own actions. An action is really just a directory with an `action.yml` in it. There are three types of actions, `node`, `composite` and `docker`.

These types of actions are both explained further below.

> **Tip:** When first developing an action, it is useful to load it as a [local action](#local-actions) for testing.

### `actions.yml`

The `actions.yml` file contains all the metadata for the action. It decides the name, description, inputs, outputs and steps taken.

Take a look at this simple example:

```yaml
name: 'Example Action'
author: 'Me, I wrote it'
description: |
  A simple action that just takes some input and writes it to a file.

inputs:
  message:
    description: 'The message to be stored'
    default: 'default message'

runs:
  using: 'composite'
  steps:
    - run: echo ${{ inputs.message }} > message.txt
```

You can run any commands with the `run` key that you may also run normally in a workflow.
