# signers-data (Python)

Shared ASL landmark dataset contract: labels, feature-layout constants and
CSV loading for `landmarks.csv` produced by the extraction stage.

- **Labels** — the 24 static ASL fingerspelling letters `A–I`, `K–Y`
  (`J` and `Z` are dynamic signs and excluded).
- **Features** — 126 floats per sample: 21 MediaPipe hand landmarks × 3
  wrist-normalised coordinates, then 21 hand connections × 3 bone vectors.
- **CSV** — `FEATURE_COUNT` feature columns followed by one label column.

The Rust crate `signers-data` (`packages/data/rust`) implements the same
contract — keep the two in sync.

## Commands

```bash
uv sync --extra dev
uv run pytest -q
uv run ruff check src tests
```
