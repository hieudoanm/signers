# 07 — UI/UX Design

- **Landing** (`packages/landing`) — `@signers/landing`, Next.js 16
  static export under `basePath: /signers`; shared landing molecule
  conventions (Navbar/Hero/Features/CTA/Footer) and DaisyUI theming.
- **Realtime overlay** (`signers test`) — webcam feed with the predicted
  letter drawn on-frame; ESC quits. Minimal by design — it is a demo
  surface, not a product UI.
- **Honesty rule** — copy reflects the current baseline (RandomForest +
  ONNX); do not imply neural/production accuracy that does not exist.
