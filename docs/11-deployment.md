# 11 — Deployment

- **CI** — pnpm workspace checks + landing build → GitHub Pages under
  `basePath: /signers`; cargo/pytest jobs per package.
- **Site** — `packages/landing` static export → GitHub Pages.
- **Pipeline** — runs locally via `uv`/`cargo`; no hosted deployment.
- **Artifacts** — `*.pkl`/`*.onnx`/`model.json` are local build outputs;
  publish deliberately (e.g. landing `public/models/`) if a demo needs
  them — they are currently gitignored or bundled per package policy.
