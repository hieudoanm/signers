# signers-pipeline

Sign-language model development pipeline: sign images → MediaPipe hand
landmarks → 126-dim feature vectors → trained classifier → portable model
artifacts (`.pkl`/`.joblib`, `.onnx`, `model.json`).

Two mirror implementations of the same stages and dataset contract:

| Dir | Impl | CLI | Artifacts |
| --- | ---- | --- | --------- |
| `python/` | Python (`uv`) | `signers` | `sign_model.pkl`, `sign_model.onnx` |
| `rust/` | Rust (`cargo`) | `signers-rs` | `model.json` |

MediaPipe-bound stages (image → landmarks, webcam inference) are
Python-only; the Rust twin covers `features`/`train`/`infer`.

The dataset contract lives inside each implementation —
`signers_pipeline.data` (Python) and `src/data` (Rust) — keep them in
sync. See `python/README.md` and `rust/README.md` for per-package docs.
