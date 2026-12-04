# 10 — Implementation Plan

## Delivered

- `signers` CLI with all four stages (extract/train/test/convert).
- `signers-rs` Rust twin (features/train/infer) + `model.json`.
- Dataset contract merged into the pipeline packages
  (`signers_pipeline.data` / `src/data`).
- Bundled dataset (`dataset/`), `landmarks.csv`, `sign_model.pkl`,
  `hand_landmarker.task`.
- Landing scaffold → GitHub Pages.
- Spec docs (`docs/00`–`12`) + `scripts/` conventions.

## Next (candidate)

- Torch backend stage producing `.pt` checkpoints (MLP or
  landmark-encoder on the 126-dim vectors) + ONNX/torchscript export.
- More sign vocabulary beyond the 24 static letters (dynamic signs need
  temporal features — out of current contract scope).
- Landing demo surface (in-browser inference via wasm or ONNX Runtime
  Web) if a portable runtime artifact stabilises.
- `scripts/` helpers (`train-all.sh`, landmarker downloader) as run
  frequency justifies them.
