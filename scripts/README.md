# scripts/

Operator helper scripts for the `signers` pipeline — thin shell wrappers
around the `signers` / `signers-rs` CLIs for repeated end-to-end runs
(dataset refresh → extract → train → evaluate → artifact collection).

## Conventions

- Bash, `set -euo pipefail`, runnable from the repo root.
- Scripts call `uv run signers …` / `cargo run -p signers-rs …` inside
  `packages/pipeline/{python,rust}` — they do not duplicate pipeline logic.
- Generated artifacts (`landmarks.csv`, `*.pkl`, `*.onnx`, `model.json`)
  stay under `packages/pipeline/` and remain gitignored.

## Contents

| Script | Purpose |
| ------ | ------- |
| _(planned)_ `train-all.sh` | extract → train → convert in one pass, prints accuracy + artifact paths |
| _(planned)_ `download-landmarker.sh` | fetch `hand_landmarker.task` into `packages/pipeline/python/models/` |

Add a script here when a pipeline invocation is run often enough to be
worth a named entry point; keep one-off experiments in `packages/pipeline/python`.
