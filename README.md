# signers

Open-source American Sign Language alphabet recogniser: MediaPipe hand
landmarks → a shared dataset contract implemented in both Python and Rust →
classifier training → ONNX export → realtime webcam inference.

Migrated from the `drive/images/jpg/asl` four-stage pipeline
(`1-extract` / `2-train` / `3-test` / `4-convert`) into a monorepo.

## Structure

```text
signers/
├── packages/
│   ├── landing/          # @signers/landing — Next.js 16 static export → GitHub Pages
│   └── data/
│       ├── python/       # signers-data (uv) — labels, schema, CSV loader
│       ├── rust/         # signers-data (cargo) — same contract, zero deps
│   └── pipeline/        # signers-pipeline — uv project + rust/ cargo twin
├── assets/               # (reserved for generated media)
└── Makefile              # install / lint / test / build orchestration
```

## Dataset contract (`packages/data`)

Both implementations describe the same `landmarks.csv` produced by the
extraction stage:

- **Labels** — 24 static ASL fingerspelling letters `A–I`, `K–Y`
  (`J` and `Z` are dynamic signs — motion is the signal — and excluded).
- **Features** — 126 floats per sample:
  - 21 MediaPipe hand landmarks × 3 coordinates, each expressed relative to
    the wrist and divided by the wrist→middle-MCP distance (scale- and
    position-invariant);
  - 21 hand connections × 3 bone vectors.
- **CSV** — `FEATURE_COUNT` feature columns followed by one label column.

Keep the Python and Rust crates in sync — they are the contract.

## Pipeline (planned stages)

| Stage      | Source            | Status      |
| ---------- | ----------------- | ----------- |
| extract    | `signers extract` (py) / `signers-rs features` (rs) | ported both¹ |
| train      | `signers train` (py) / `signers-rs train` (rs)         | ported both   |
| test       | `signers test` (py) / `signers-rs infer` (rs)           | ported both²  |
| convert    | `signers convert` (py, pkl→onnx) / `model.json` (rs)     | ported both   |

¹ Rust `features` covers the landmark→CSV transform; MediaPipe image→landmark
detection stays Python-only (no mature Rust binding).
² Rust `infer` is batch prediction over landmark CSVs; the webcam loop stays
Python.
| data       | `packages/data/`  | scaffolded  |
| landing    | `packages/landing`| scaffolded  |

## Commands

```bash
pnpm install                 # JS workspace (landing)
make install                 # also uv syncs packages/data/python

make lint / test / build     # turbo + cargo + pytest orchestration
```

Per-package commands live in each package's README/AGENTS.

## Pipeline quickstart

```bash
cd packages/pipeline && uv sync --extra dev
uv run signers extract --dataset /path/to/asl/1-extract/dataset --output landmarks.csv
uv run signers train   --csv landmarks.csv
uv run signers test    --model models/sign_model.pkl   # webcam, ESC quits
uv run signers convert --model models/sign_model.pkl --output models/sign_model.onnx
```

## License

MIT — see `LICENSE`.
