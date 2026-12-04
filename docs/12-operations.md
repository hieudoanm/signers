# 12 — Operations

## Build & checks

```bash
pnpm install && make install
make lint && make test && make build
cd packages/pipeline/python && uv sync --extra dev && uv run pytest -q
cd packages/pipeline/rust && cargo test && cargo clippy --all-targets -- -D warnings
```

## Pipeline runs

```bash
cd packages/pipeline/python
uv run signers extract --dataset dataset --output landmarks.csv
uv run signers train   --csv landmarks.csv
uv run signers test    --model models/sign_model.pkl   # ESC quits
uv run signers convert --model models/sign_model.pkl --output models/sign_model.onnx
```

## Debugging

- Stage order matters: extract → train → test → convert; each writes
  its own output so partial runs show where they stopped.
- `extract`/`test` need `models/hand_landmarker.task` (MediaPipe tasks
  API, mediapipe ≥ 1.3) — override with `--landmarker`.
- `features.py` is MediaPipe-free — unit-test the transform directly
  when landmark detection is the suspect.
- Reproducibility: `train` is seeded (`--seed 42`); compare runs by
  accuracy + classification report.

## Known sharp edges

- `.pkl` is sklearn-version-sensitive — retrain rather than loading
  across environments; distribute `.onnx`/`model.json` instead.
- Only 24 static letters are in contract scope — `J`/`Z` and dynamic
  signs are deliberately excluded.
- Webcam inference is Python-only; batch/offline eval uses
  `signers-rs infer` or a CSV through the Python model.

## Security

- Everything runs locally; the only network need is fetching
  `hand_landmarker.task` once (or any future dataset download).
- No user data leaves the machine — webcam frames are processed
  in-process.
