# 06 — API Specification

There is no HTTP/service API. The contracts are the pipeline CLIs.

## `signers` (Python — `packages/pipeline/python`)

| Command | Key args | Input → Output |
| ------- | -------- | -------------- |
| `extract` | `--dataset`, `--output`, `--landmarker` | `LABEL/*.jpg` → `landmarks.csv` |
| `train` | `--csv`, `--output`, `--test-size`, `--seed`, `--n-estimators` | CSV → `sign_model.pkl` |
| `test` | `--model`, `--camera`, `--landmarker` | webcam → overlay |
| `convert` | `--model`, `--output`, `--opset` | `.pkl` → `.onnx` |

## `signers-rs` (Rust — `packages/pipeline/rust`)

| Command | Key args | Input → Output |
| ------- | -------- | -------------- |
| `features` | `--input`, `--output` | raw landmark CSV → contract CSV |
| `train` | `--csv`, `--output` | CSV → `model.json` |
| `infer` | `--model`, `--csv`, `--raw` | CSV → predictions |

## Contract notes

- `landmarks.csv` schema is owned by the in-pipeline contract
  (`signers_pipeline.data` / `src/data`) — 126 features + `label`;
  both languages must agree.
- `model.json` = `{classes, n_features, forest}` — numeric labels encoded
  to `u32` class indices with the class table alongside.
