---
title: 'Instance logo'
license: 'CC-BY-SA-4.0'
---

The logo of a Forgejo instance can be changed to make it easier to identify among other instances.

All logo files are located in `public/assets/img/`

## Favicon

Favicons are mainly used by the browser. They should be square images with transparent backgrounds in appropriate format.

_Note_: `/favicon.ico` always permanently redirects to `/assets/img/favicon.png`. Supplying a favicon in `.ico` format is not supported.

* `favicon.svg` is the main file in a vector format
* `favicon.png` is a raster fallback for old browsers. Recommended resolution: 180px

## Logo

* `logo.svg` is primarily used by the UI: in the navbar and on some pages
* `logo.png` is referenced in the Web Application Manifest and for Open Graph. Recommended resolution: 512px.

## Other logos

* `avatar_default.png` is used for to represent a commit authors who are unknown to the instance, when 3rd party avatar systems such as Gravatar or Libravatar are not used
* `apple-touch-icon.png` is used for large icons in proprietary Apple software. Recommended resolution: 180px. It can be same file as `favicon.png`.
