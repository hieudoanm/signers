# 08 — Tech Stack

## Allowed

- **Node 26 + pnpm 12 + Turborepo** — `packages/landing` (`@signers/*`).
- **Next.js 16 static export** (`output: "export"`), React 19,
  Tailwind + DaisyUI.
- **Python + `uv`** — `packages/pipeline`, `packages/data/python`;
  sklearn (RandomForest), joblib, mediapipe (tasks API), opencv,
  skl2onnx, numpy/pandas via `signers-data`.
- **Rust + cargo** — `packages/data/rust`, `packages/pipeline/rust`
  (smartcore RandomForest, serde JSON artifacts).
- **MediaPipe HandLandmarker** (`hand_landmarker.task`) — image →
  landmarks; Python-only stage.

## Forbidden

- No server features/API routes in the landing app.
- No hosted inference service, accounts, or telemetry.
- No Rust MediaPipe bindings — stages requiring them stay Python.
- No editing of generated artifacts (`landmarks.csv`, `*.pkl`,
  `*.onnx`, `model.json`) by hand.
