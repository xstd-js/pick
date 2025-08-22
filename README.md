[![npm (scoped)](https://img.shields.io/npm/v/@xstd/pick.svg)](https://www.npmjs.com/package/@xstd/pick)
![npm](https://img.shields.io/npm/dm/@xstd/pick.svg)
![NPM](https://img.shields.io/npm/l/@xstd/pick.svg)
![npm type definitions](https://img.shields.io/npm/types/@xstd/pick.svg)
![coverage](https://img.shields.io/badge/coverage-100%25-green)

<picture>
  <source height="64" media="(prefers-color-scheme: dark)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-dark.png?raw=true">
  <source height="64" media="(prefers-color-scheme: light)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
  <img height="64" alt="Shows a black logo in light color mode and a white one in dark color mode." src="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
</picture>

## @xstd/pick

Pick implementation.

## 📦 Installation

```shell
yarn add @xstd/pick
# or
npm install @xstd/pick --save
```

## 📜 Documentation

```ts
declare function pick<GInput, GKey extends keyof GInput>(
  input: GInput,
  keys: Iterable<GKey>,
): Pick<GInput, GKey>
```
