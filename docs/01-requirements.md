# 01 — Requirements

## Functional requirements

- **FR-1** Extract hand landmarks from `dataset/<LABEL>/*.jpg` images via
  MediaPipe HandLandmarker and write `landmarks.csv` (`f0…f125,label`).
- **FR-2** Train a classifier on `landmarks.csv` with a stratified split,
  report accuracy + classification report, persist the model artifact.
- **FR-3** Run realtime webcam inference: frame → landmarks → features →
  prediction → letter overlay (ESC quits).
- **FR-4** Convert the trained model to a portable artifact (`.pkl` →
  `.onnx` on the Python path; `model.json` on the Rust path).
- **FR-5** Provide a Rust twin (`signers-rs`) implementing the same
  dataset contract for stages with a native backend.

## Non-functional requirements

- **NFR-1** Python and Rust implementations must produce identical
  feature vectors — the contract is the boundary, verified by tests on
  both sides.
- **NFR-2** Training is seeded and reproducible (`--seed`, default 42).
- **NFR-3** Feature transform must be position- and scale-invariant
  (wrist-relative, normalised by wrist→middle-MCP distance).
- **NFR-4** MediaPipe-bound stages stay Python-only; no immature Rust
  bindings.
- **NFR-5** pnpm 12 + Node 26 + Turborepo for JS; `uv` for Python;
  cargo for Rust; Conventional Commits enforced.
