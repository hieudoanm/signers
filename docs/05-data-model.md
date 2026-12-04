# 05 — Data Model

## Dataset contract (`signers_pipeline.data` / `src/data`)

`landmarks.csv` — the boundary between images and model:

- **Labels** — 24 static ASL fingerspelling letters `A–I`, `K–Y`
  (`J`/`Z` dynamic — excluded).
- **Features** — 126 floats per sample:
  - 21 MediaPipe hand landmarks × 3 coords, wrist-relative and divided
    by wrist→middle-MCP distance;
  - 21 hand connections × 3 bone vectors.
- **CSV** — `f0…f125` feature columns + one `label` column.

## Image corpus

`packages/pipeline/python/dataset/<LABEL>/*.jpg` — per-letter image folders;
`extract` consumes them into `landmarks.csv`.

## Model artifacts

| Artifact | Producer | Format | Consumer |
| -------- | -------- | ------ | -------- |
| `sign_model.pkl` | `signers train` (joblib) | pickled sklearn RandomForest | `signers test`, `signers convert` |
| `sign_model.onnx` | `signers convert` (skl2onnx, opset 12) | ONNX graph | non-Python runtimes |
| `model.json` | `signers-rs train` (smartcore) | serde JSON forest | `signers-rs infer` |
| `*.pt` | — (planned) | PyTorch checkpoint | future torch backend |

- `.pkl` is Python/sklearn-version-sensitive — an intermediate, not a
  distribution format; `.onnx`/`model.json` are the portable outputs.
- `hand_landmarker.task` is a runtime input (MediaPipe weights), not a
  produced artifact.
