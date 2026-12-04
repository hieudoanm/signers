# 03 — User Stories

- **US-1** As a developer, I want one CLI that runs extract → train →
  test → convert so the whole pipeline is a single entry point.
- **US-2** As a developer, I want the dataset contract in both Python
  and Rust so either backend produces identical features.
- **US-3** As a user, I want webcam inference that shows the predicted
  letter live so I can try the recogniser immediately.
- **US-4** As a deployer, I want portable artifacts (`.onnx`,
  `model.json`) so the model runs outside Python/sklearn.
- **US-5** As a maintainer, I want seeded, stratified training so
  accuracy numbers are comparable across runs.
