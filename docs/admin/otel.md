---
title: 'Open Telemetry integration'
license: 'CC-BY-SA-4.0'
---

[OpenTelemetry](https://opentelemetry.io/) is a open source standard which allows for instrumentation of an application.
It enabled administrator to measure Forgejo performance to find potential issues
and act on them before they become unmanagable or just for debugging performance.

Forgejo currently implements only tracing part of the specification, with metrics handled by Prometheus.

## General options

Administrator can enable the feature by setting the global variable `[opentelemetry].ENDPOINT` to a valid URL such as `http://example.com:4317`. Setting `unix` or `http` will also set `[opentelemetry].INSECURE` to `true` by default to ensure that exporter will send data.

While data is sent with protobuf, `[opentelemetry].COMPRESSION` can be set to `gzip` to further compress it.

`[opentelemetry].TIMEOUT` controls timeout of the exporters and it's set to `10s` by default.
`[opentelemetry].HEADERS` can be set to add custom headers to the exports.

`[opentelemetry].CERTIFICATE` can be set to enable TLS while exporting data and can be further complimented by `[opentelemetry].CLIENT_CERTIFICATE` and `[opentelemetry].CLIENT_KEY` to also ensure client validation by the collector.

All the general options have their own overrides in more specific sections.

## Resources

Administrator can set the name and custom attributes to enrich the exported items with more metadata. By default Forgejo sets `service.name` to `forgejo`, but this can be changed with `[opentelemetry.resources].SERVICE_NAME` setting. Additionally more metadata is added using resource discovery controllable with `[opentelemetry.resources].ENABLE_DECODERS`. Available options can be found in [config cheat sheet](../config-cheat-sheet/#opentelemetry-resources-opentelemetryresources).

Custom resource attributes can be set with `[opentelemetry.resources].RESOURCE_ATTRIBUTES` in format `key=value,key2=value2`. It's best to follow the [Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/resource/) for resource while adding custom attributes as collection stores may visualize them better.

## Traces

`[opentelemetry.traces]` section contains every key from the general options as well as couple specific to traces.

`[opentelemetry.traces].SAMPLER` and `[opentelemetry.traces].SAMPLER_ARG` can be used to pick a sampling system for traces. More details can be found in the [config cheat sheet](../config-cheat-sheet/#opentelemetry-traces-opentelemetrytraces).
