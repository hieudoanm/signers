# signers-data (Rust)

Shared ASL landmark dataset contract: labels, feature-layout constants and
CSV loading for `landmarks.csv` produced by the extraction stage.

Mirrors `signers_data` in `packages/data/python` — same labels, same feature
layout, same CSV shape. Keep the two implementations in sync.

- **Labels** — the 24 static ASL fingerspelling letters `A–I`, `K–Y`
  (`J` and `Z` are dynamic signs and excluded).
- **Features** — 123 floats per sample: 21 MediaPipe hand landmarks × 3
  wrist-normalised coordinates, then 20 hand connections × 3 bone vectors.
- **CSV** — `FEATURE_COUNT` feature columns followed by one label column.

## Commands

```bash
cargo test
cargo clippy --all-targets -- -D warnings
cargo fmt --check
```
