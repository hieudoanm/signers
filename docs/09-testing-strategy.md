# 09 — Testing Strategy

- **JS side** — `pnpm typecheck && pnpm lint && pnpm test && pnpm build`
  across the workspace; landing `test` uses `--passWithNoTests`.
- **Python** — `uv run pytest -q` + `ruff check` in
  `packages/pipeline/python` (contract tests in `tests/test_{labels,dataset}`);
  `features.py` is unit-tested without MediaPipe (depends only on
  `.x`/`.y`/`.z`).
- **Rust** — `cargo test` + `clippy --all-targets -- -D warnings` +
  `fmt --check` in `packages/pipeline/rust` (`src/data/` tests included).
- **Contract parity** — Python `signers_pipeline.data` and Rust
  `src/data` must produce identical vectors; schema changes update
  both.
- **Acceptance** — clean `pnpm build` emitting `out/`, green pytest/
  cargo suites, and a successful `signers train` run are the gates.
