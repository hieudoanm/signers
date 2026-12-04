# AGENTS.md — signers

Open-source ASL alphabet recognition: MediaPipe hand landmarks → shared
dataset contract (Python + Rust) → classifier → ONNX → realtime inference.
Migrated from `drive/images/jpg/asl` (extract/train/test/convert pipeline).

## Structure

```text
signers/
├── packages/
│   ├── landing/          # @signers/landing — Next.js 16 static export → GitHub Pages
│   └── data/
│       ├── python/       # signers-data (uv project, src layout)
│       ├── rust/         # signers-data (cargo crate, zero deps + tempfile dev-dep)
│   └── pipeline/         # signers-pipeline — uv project (extract/train/test/convert)
│       └── rust/         #   + cargo crate signers-rs (features/train/infer twin)
├── assets/               # generated media (gitignored outputs welcome)
├── Makefile              # install / lint / test / build
└── .github/workflows/    # CI: landing, data-python, data-rust
```

## Commands

```bash
pnpm install                    # JS workspace (landing only)
make install                    # + uv sync in packages/data/python

pnpm dev|build|lint|test|typecheck|format   # turbo across packages/landing

cd packages/data/python && uv sync --extra dev && uv run pytest -q
cd packages/data/rust   && cargo test && cargo clippy --all-targets -- -D warnings
cd packages/pipeline        && uv sync --extra dev && uv run signers --help
cd packages/pipeline/rust   && cargo test && cargo clippy --all-targets -- -D warnings
```

## Conventions

- pnpm 12 + Node 26 + Turborepo; `packages/landing` is a static-export
  Next.js app (`output: "export"`, `basePath: "/signers"` in production) —
  no API routes, no server features.
- `packages/data/python` and `packages/data/rust` implement the **same
  dataset contract** (24 labels A–I/K–Y, 126 features, label-last CSV).
  Any schema change must land in both — and in `signers_pipeline.features`
  (Python) / `features.rs` (Rust), which must produce identical vectors.
- Landing `src/components/molecules/` files are byte-identical across
  `hieudoanm/*/packages/landing` repos — do not fork; pass content via props.
- Git hooks (when installed): `.husky/pre-commit` runs lint-staged
  (prettier + rustfmt), `.husky/commit-msg` enforces Conventional Commits.

## Validation

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build   # JS side
make lint && make test                                    # data side
```
