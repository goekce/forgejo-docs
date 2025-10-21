---
title: 'PyPI Package Registry'
license: 'Apache-2.0'
origin_url: 'https://github.com/go-gitea/gitea/blob/e865de1e9d65dc09797d165a51c8e705d2a86030/docs/content/usage/packages/pypi.en-us.md'
---

Publish [PyPI](https://pypi.org/) packages for your user or organization.

## Requirements

To work with the PyPI package registry, you need to use the tools [pip](https://pypi.org/project/pip/) to consume and [twine](https://pypi.org/project/twine/) to publish packages.

## Configuring the package registry

To register the package registry you need to edit your local `~/.pypirc` file. Add

```ini
[distutils]
  index-servers =
    {server}

[{server}]
repository = https://forgejo.example.com/api/packages/{owner}/pypi
username = {username}
password = {access_token}
```

| Placeholder    | Description                                                    |
| -------------- | -------------------------------------------------------------- |
| `server`       | Freely chosen name of the index server, e.g., `forgejo`.       |
| `owner`        | The owner of the package.                                      |
| `username`     | Your Forgejo username.                                         |
| `access_token` | Your [personal access token](../../api-usage/#authentication). |

## Publish a package

Publish a package by running the following command:

```shell
python -m twine upload --skip-existing --repository {server} /path/to/dist/*
```

The package files have the extensions `.tar.gz` and `.whl`.

You cannot publish a package if a package of the same name and version already exists. You must delete the existing package first.

## Install a package

To install a public PyPI package from the package registry without dependencies, execute the following command:

```shell
pip install --index-url https://forgejo.example.com/api/packages/{owner}/pypi/simple --no-deps {package_name}
```

If the package has dependencies on the official PyPI repository, use:

```sh
pip install --index-url https://forgejo.example.com/api/packages/{owner}/pypi/simple --extra-index-url https://pypi.org/simple {package_name}
```

This will look for the package and its dependencies first in the owner’s PyPI repository and then, if not found, in the official PyPI repository.

A private PyPI package can be installed with:

```shell
pip install --index-url https://{username}:{access_token}@forgejo.example.com/api/packages/{owner}/pypi/simple --no-deps {package_name}
```

| Parameter      | Description                                                    |
| -------------- | -------------------------------------------------------------- |
| `username`     | Your Forgejo username.                                         |
| `access_token` | Your [personal access token](../../api-usage/#authentication). |
| `owner`        | The owner of the package.                                      |
| `package_name` | The package name.                                              |

For example:

```shell
pip install --index-url https://testuser:password123@forgejo.example.com/api/packages/testuser/pypi/simple --no-deps test_package
```

You can use `--extra-index-url` instead of `--index-url` but that makes you vulnerable to dependency confusion attacks because `pip` checks the official PyPI repository for the package before it checks the specified custom repository. Read the `pip` docs for more information.
