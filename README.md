# Commitkin replay for Pierre and Fyrden maintainers

[Commitkin](https://www.commitkin.com) packages this independent snapshot of @pierre/highlights for [Fyrden’s Markdown tests](https://github.com/commitkin/demo-fyrden-highlights). Neither project sponsors this replay.

The default branch uses [the parent](https://github.com/pierrecomputer/pierre/commit/9cb6e068780ac24904d5328ce2843cdc770a6cf0). The comparison uses [Pierre #1232](https://github.com/pierrecomputer/pierre/commit/5615e21b0a4f5287b665a93bc246c1c50910dbe2). Both manifests declare 0.3.0. These are source snapshots, not a comparison of published releases.

Each snapshot preserves the original packages/highlights build inputs, manifest, documentation, Apache 2.0 license, theme notices and root tsconfig.options.json. The demo omits tests, benchmarks and unrelated workspace packages. It supplies a standalone npm build lock in place of the pnpm workspace and includes generated dist for offline packing. No changes to the language table or lexer code were made for the demo.

To reproduce the build with Node 26.14.0 and npm 11.21.3 on macOS arm64, run from the repository root

```sh
npm ci
cd packages/highlights
../../node_modules/.bin/bun ./scripts/build.ts
../../node_modules/.bin/tsdown
npm pack --offline
```

The upstream build uses Bun 1.4.0, binaryen 132.0.0, wabt 1.0.39, tsdown 0.22.14 and TypeScript 7.0.2. Commitkin packs packages/highlights on Linux. The separate control reverts the comparison commit and checks the resulting tree matches the parent before repacking.
