# tree-sitter-dfraw

[![CI](https://github.com/grammar-grove/tree-sitter-dfraw/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-dfraw/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for Dwarf Fortress raw files, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

Forked from [JellyApple102/tree-sitter-dfraw](https://github.com/JellyApple102/tree-sitter-dfraw) at commit `97aaf658`,
without its history, which holds screenshots of game data and vendored `node_modules`. The grammar and queries were
carried over; the tests were written here. Upstream changes are applied by hand, never merged; the
[polyrepo](https://github.com/grammar-grove/polyrepo) records the last synced commit.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Known limitations

- Text outside brackets is one `comment` node per word.
- The game reads raw files as `.txt`, which this grammar does not claim: an editor has to be told which files are raws.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

Change `grammar.js` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

[MIT](LICENSE), with the upstream author's copyright retained.
