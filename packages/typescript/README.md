# @kevinmarrec/tsconfig

## Description

Opinionated [TypeScript](https://www.typescriptlang.org) config.

## Opinions

Have a direct look at the [source (tsconfig.json)](https://github.com/kevinmarrec/config/blob/main/packages/typescript/tsconfig.json).

## Usage

> Requires [TypeScript](https://www.typescriptlang.org) v5.7 _or later_.

```json
{
  "extends": "@kevinmarrec/tsconfig"
}
```

### Cloudflare Workers

> Requires [TypeScript](https://www.typescriptlang.org) v7 _or later_ (or `bun check`), for `ES2026`.

```json
{
  "extends": "@kevinmarrec/tsconfig/cloudflare-worker",
  "include": ["src", ".cloudflare/types"]
}
```
