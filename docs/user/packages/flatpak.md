---
title: 'Flatpak OCI Registry'
---

[Flatpak](https://flatpak.org) supports 2 Kinds of repos: OSTree and a OCI registry with an [additional API](https://github.com/flatpak/flatpak-oci-specs).
Forgejo supports distributing Flatpaks through the OCI (Container) registry.


## Building

You first need to build a OCI Image of your Flatpak:
```sh
flatpak-builder build-dir <Manifest>
flatpak build-export export build-dir
flatpak build-bundle export --oci image <AppID>
```

### Runtime repo

As you may know, Flatpak Apps needs a Runtime (e.g. `org.freedesktop.Platform`) to work.
If you don't won't to upload a full RUntime in your repo, you can set a runtime repo (e.g. [Flathub](https://flathub.org)), which Flatpak uses to install a missing Runtime.

```sh
flatpak build-bundle export --runtime-repo https://dl.flathub.org/repo/flathub.flatpakrepo --oci image <AppID>
```

Please not that this feature is new and not n a stable version of Flatpak yet.

## Uploading

The following example uses [skopeo](https://github.com/containers/skopeo). You can use any otehr OCI tool you like.

```sh
skopeo login forgejo.example.com
skopeo copy oci:image docker://forgejo.example.com/{Username}/{Name}
```
Please note that `Username` and `Name` must be lowercase. `Name` is the name of the OCI package. It is ignored by Flatpak, yo you can choose whatever name you want.

## Installing a package

To install a package, you first need to add the repo.
```sh
flatpak remote-add --if-not-exists forgejo https://forgejo.example.com//api/packages/{Username}/container/flatpak/repo.flatpakrepo
```

After that you can install your package:
```sh
flatpak install forgejo <AppID>
```
