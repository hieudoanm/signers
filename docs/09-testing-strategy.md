# 09 — Testing Strategy

- **JS side** — `pnpm typecheck && pnpm lint && pnpm test && pnpm build`
  across the workspace; landing `test` uses `--passWithNoTests`.
- **Python** — `uv run pytest -q` + `ruff check` in
  `packages/pipeline` and `packages/data/python`; `features.py` is
  unit-tested without MediaPipe (depends only on `.x`/`.y`/`.z`).
- **Rust** — `cargo test` + `clippy --all-targets -- -D warnings` +
  `fmt --check` in `packages/data/rust` and `packages/pipeline/rust`.
- **Contract parity** — Python and Rust `signers-data` must produce
  identical vectors; schema changes update both crates.
- **Acceptance** — clean `pnpm build` emitting `out/`, green pytest/
  cargo suites, and a successful `signers train` run are the gates.
