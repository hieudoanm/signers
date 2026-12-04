"""Stage 1 — extract: dataset images → ``landmarks.csv``.

Iterates ``<dataset>/<LABEL>/*.jpg``, runs MediaPipe Hands on each image,
and writes one CSV row per detected hand: ``FEATURE_COUNT`` feature
columns followed by the label (the `signers-data` contract).
"""

from __future__ import annotations

import csv
import os
from pathlib import Path

import cv2
import mediapipe as mp
from signers_data import FEATURE_COUNT, LABELS
from tqdm import tqdm

from signers_pipeline.features import extract_features

mp_hands = mp.solutions.hands


def run(dataset_dir: str | Path, output_csv: str | Path) -> int:
    dataset_dir = Path(dataset_dir)
    output_csv = Path(output_csv)
    output_csv.parent.mkdir(parents=True, exist_ok=True)

    hands = mp_hands.Hands(
        static_image_mode=True,
        max_num_hands=1,
        min_detection_confidence=0.5,
    )

    labels = sorted(
        d
        for d in os.listdir(dataset_dir)
        if (dataset_dir / d).is_dir() and d in LABELS
    )
    print(f"Found {len(labels)} labels: {labels}")

    rows: list[list[object]] = []
    for label in labels:
        files = sorted(os.listdir(dataset_dir / label))
        print(f"Processing '{label}' ({len(files)} images)")
        for file in tqdm(files, leave=False):
            img = cv2.imread(str(dataset_dir / label / file))
            if img is None:
                continue
            img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
            results = hands.process(img_rgb)
            if not results.multi_hand_landmarks:
                continue
            features = extract_features(results.multi_hand_landmarks[0].landmark)
            rows.append([*features, label])

    hands.close()

    with open(output_csv, "w", newline="") as fh:
        writer = csv.writer(fh)
        writer.writerow([f"f{i}" for i in range(FEATURE_COUNT)] + ["label"])
        writer.writerows(rows)

    print(f"Saved {len(rows)} rows -> {output_csv}")
    return len(rows)
