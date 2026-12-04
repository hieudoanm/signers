"""Stage 3 — test: realtime webcam inference.

Loads the trained ``sign_model.pkl``, streams webcam frames through
MediaPipe Hands, extracts the same 123-feature vector used in training
(the original script fed raw 63 landmarks — a latent bug fixed here), and
overlays the predicted letter. ESC quits.
"""

from __future__ import annotations

import time
from pathlib import Path

import cv2
import joblib
import mediapipe as mp

from signers_pipeline.features import extract_features

mp_hands = mp.solutions.hands


def run(model_path: str | Path = "models/sign_model.pkl", camera: int = 0) -> None:
    model = joblib.load(model_path)
    print(f"Loaded model <- {model_path}")

    hands = mp_hands.Hands(
        static_image_mode=False,
        max_num_hands=1,
        min_detection_confidence=0.7,
        min_tracking_confidence=0.7,
    )

    cap = cv2.VideoCapture(camera)
    if not cap.isOpened():
        raise RuntimeError("failed to access webcam")

    print("Webcam started — ESC to exit")
    last_pred_time = 0.0
    try:
        while True:
            ret, frame = cap.read()
            if not ret:
                print("Failed to read frame")
                break

            img_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = hands.process(img_rgb)

            if results.multi_hand_landmarks:
                features = extract_features(
                    results.multi_hand_landmarks[0].landmark
                )
                pred = model.predict([features])[0]

                now = time.time()
                if now - last_pred_time > 1:
                    print(f"Prediction: {pred}")
                    last_pred_time = now

                cv2.putText(
                    frame,
                    f"Sign: {pred}",
                    (50, 50),
                    cv2.FONT_HERSHEY_SIMPLEX,
                    1,
                    (0, 255, 0),
                    2,
                )
            elif int(time.time()) % 10 == 0:
                pass  # no-hand state is visual only

            cv2.imshow("Sign Language Detection", frame)
            if cv2.waitKey(1) & 0xFF == 27:
                break
    finally:
        cap.release()
        cv2.destroyAllWindows()
        hands.close()
        print("Done")
