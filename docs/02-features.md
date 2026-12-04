# 02 — Features

## Pipeline (`packages/pipeline/python`, `signers` CLI)

- `extract` — `dataset/<LABEL>/*.jpg` → MediaPipe Hands → `landmarks.csv`.
- `train` — `landmarks.csv` → stratified split → RandomForest →
  `sign_model.pkl` (joblib), prints accuracy + classification report.
- `test` — webcam → MediaPipe → `extract_features` → live letter
  overlay.
- `convert` — `sign_model.pkl` → skl2onnx (opset 12) → `model.onnx`.
- `features.py` — shared transform (mirror X, wrist-normalise, bone
  vectors) used identically by extract/test and unit-testable without
  MediaPipe.

## Rust twin (`packages/pipeline/rust`, `signers-rs`)

- `features` — raw 63-landmark CSV rows → contract `landmarks.csv`.
- `train` — smartcore RandomForest → `model.json`.
- `infer` — batch prediction over feature (or `--raw`) CSV rows.

## Dataset contract (`signers_pipeline.data` / `src/data`)

- Python `src/signers_pipeline/data/` + Rust `src/data/` — labels
  (24 letters), feature-layout constants, CSV loader; the single source
  of truth for `landmarks.csv`, kept in sync across both languages.

## Landing (`packages/landing`)

- `@signers/landing` — Next.js 16 static export → GitHub Pages
  (`/signers`).

## Bundled data

- `packages/pipeline/python/dataset/` — ASL alphabet JPGs.
- `packages/pipeline/python/landmarks.csv` — extracted 126-feature dataset.
- `packages/pipeline/python/models/` — `sign_model.pkl` +
  `hand_landmarker.task`.
