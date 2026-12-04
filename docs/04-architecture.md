# 04 — Architecture

- **`packages/pipeline/`** — `signers-pipeline` `uv` project:
  `src/signers_pipeline/{cli,extract,features,train,realtime,convert}.py`;
  `dataset/` (JPGs), `landmarks.csv`, `models/` artifacts; `rust/` holds
  the `signers-rs` cargo twin.
- **`packages/data/python` + `packages/data/rust`** — `signers-data` in
  two languages: the shared contract (labels, schema, CSV loading).
  Any schema change must land in both.
- **`packages/landing/`** — `@signers/landing`, Next.js 16 static export
  (`output: "export"`), `basePath: /signers` in production.
- **`assets/`** — canonical branding SVGs + render scripts.
- **`scripts/`** — operator helper scripts (see `scripts/README.md`).

## Boundaries

- `cli.py` is a thin argparse layer — business logic lives in the stage
  modules; `features.py` is the only shared transform.
- MediaPipe-bound stages (`extract` image detection, `test` webcam) are
  Python-only — the Rust twin covers `features`/`train`/`infer`.
- The Python and Rust data crates must stay in sync — they are the
  contract; `signers_pipeline.features` must produce identical vectors.
- Model artifacts (`*.pkl`, `*.onnx`, `model.json`) are build outputs —
  regenerate via the pipeline rather than editing.
