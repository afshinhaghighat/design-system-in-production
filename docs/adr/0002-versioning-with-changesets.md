# ADR 0002: Fixed versioning with Changesets

**Status:** Accepted · **Date:** 2026-12-04

## Context

Components read token names directly. A token rename is a breaking change for the React
package even if no component code changes. Consumers shouldn't have to work out which
`kiln-tokens` goes with which `kiln-react`.

## Decision

Use Changesets with both packages in one `fixed` group. Every PR that changes a published
package adds a changeset describing the change from the consumer's side. A release bumps
both packages to the same version and writes both changelogs.

Breaking changes go through a deprecation release first: the old API keeps working and warns
once in development, the new API ships alongside, and a codemod is published before the
major that removes the old API.

## Consequences

- `kiln-tokens@2.0.0` always pairs with `kiln-react@2.0.0`.
- A patch to tokens also bumps the React package's version, even with no code change.
- The release workflow opens a "Version packages" PR; publishing needs an `NPM_TOKEN` secret.
