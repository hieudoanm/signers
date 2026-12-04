# 00 — Overview

Product vision and scope for `signers`.

- **What it is:** an open-source sign-language **model development
  pipeline** — it trains classifiers on sign-language images and
  produces portable model artifacts for realtime inference. The current
  target is the ASL fingerspelling alphabet: 24 static letters
  (`A–I`, `K–Y`; `J`/`Z` are dynamic signs — motion is the signal).
- **Why it exists:** migrated from the `drive/images/jpg/asl`
  four-stage script collection (`1-extract`/`2-train`/`3-test`/
  `4-convert`) into a monorepo with the dataset contract implemented in
  both Python and Rust.
- **Core idea:** reduce each sign image to 21 MediaPipe hand landmarks,
  then to a 126-dim pose-invariant feature vector (wrist-relative,
  scale-normalised coordinates + bone vectors). A classifier learns
  letter → vector; inference runs the same transform on webcam frames.
- **Surfaces (current):**
  - `packages/pipeline/python` — `signers` CLI (Python/`uv`): extract → train →
    test → convert.
  - `packages/pipeline/rust` — `signers-rs` cargo twin
    (features/train/infer).
  - `signers_pipeline.data` / `src/data` — shared dataset contract
    (lives inside the pipeline packages).
  - `packages/landing` — Next.js static-export site → GitHub Pages.
  - `scripts/` — operator helpers for pipeline runs.
- **Scope boundary:** classical RandomForest baseline today; artifact
  formats (`.pkl`, `.onnx`, `model.json`, planned `.pt`) leave room for
  neural backends. No hosted service, no accounts.
