"""Feature extraction from MediaPipe hand landmarks.

Pure Python — no MediaPipe import — so the transform is unit-testable and
reusable by every stage. Each landmark only needs ``.x``/``.y``/``.z``
attributes (MediaPipe ``NormalizedLandmark`` satisfies this).

Output layout (123 floats, matching `signers_data.FEATURE_COUNT`):

1. 21 landmarks × 3 — mirrored in X (``x → 1 − x`` to match webcam
   mirroring), expressed relative to the wrist (landmark 0) and divided by
   the wrist→middle-finger-MCP (landmark 9) distance.
2. 20 hand connections × 3 — raw bone vectors between connected
   (mirrored) landmarks.
"""

from __future__ import annotations

import math
from collections.abc import Sequence
from typing import Protocol

from signers_data import FEATURE_COUNT, N_CONNECTIONS, N_LANDMARKS


class LandmarkLike(Protocol):
    x: float
    y: float
    z: float


# MediaPipe HAND_CONNECTIONS for the 21-landmark hand model.
HAND_CONNECTIONS: tuple[tuple[int, int], ...] = (
    (0, 1), (1, 2), (2, 3), (3, 4),
    (0, 5), (5, 6), (6, 7), (7, 8),
    (5, 9), (9, 10), (10, 11), (11, 12),
    (9, 13), (13, 14), (14, 15), (15, 16),
    (13, 17), (17, 18), (18, 19), (19, 20),
)

assert len(HAND_CONNECTIONS) == N_CONNECTIONS


def _xyz(lm: LandmarkLike) -> tuple[float, float, float]:
    return float(lm.x), float(lm.y), float(lm.z)


def _distance(a: Sequence[float], b: Sequence[float]) -> float:
    return math.sqrt(sum((a[i] - b[i]) ** 2 for i in range(3)))


def extract_features(landmarks: Sequence[LandmarkLike]) -> list[float]:
    """Convert 21 hand landmarks into the 123-float feature vector."""
    if len(landmarks) != N_LANDMARKS:
        raise ValueError(f"expected {N_LANDMARKS} landmarks, got {len(landmarks)}")

    # Mirror X so the features match a webcam preview.
    mirrored = [(1.0 - p[0], p[1], p[2]) for p in (_xyz(lm) for lm in landmarks)]

    wrist = mirrored[0]
    scale = _distance(mirrored[0], mirrored[9])
    if scale == 0:
        raise ValueError("degenerate hand: wrist and middle-MCP coincide")

    features: list[float] = []
    for lm in mirrored:
        features.extend([(lm[0] - wrist[0]) / scale,
                         (lm[1] - wrist[1]) / scale,
                         (lm[2] - wrist[2]) / scale])

    for a, b in HAND_CONNECTIONS:
        lm_a, lm_b = mirrored[a], mirrored[b]
        features.extend([lm_b[0] - lm_a[0], lm_b[1] - lm_a[1], lm_b[2] - lm_a[2]])

    assert len(features) == FEATURE_COUNT
    return features
