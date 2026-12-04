//! Integration test: train → save → load → predict roundtrip on synthetic
//! data where the label is encoded in feature 0.

use signers_pipeline::model::{ModelFile, train};

fn synthetic_samples(n_per_class: usize) -> Vec<(Vec<f32>, String)> {
    let classes = ["A", "B", "C"];
    let mut samples = Vec::new();
    for (ci, class) in classes.iter().enumerate() {
        for i in 0..n_per_class {
            let mut f = vec![0.0f32; 123];
            // Strong signal in feature 0, noise elsewhere.
            f[0] = ci as f32 * 10.0 + (i as f32 % 7.0) * 0.01;
            for v in f.iter_mut().skip(1) {
                *v = ((i * 31 + ci * 17) % 13) as f32 * 0.001;
            }
            samples.push((f, class.to_string()));
        }
    }
    samples
}

#[test]
fn train_save_load_predict() {
    let samples = synthetic_samples(30);
    let (model, acc) = train(&samples, 20, 0.2, 42).expect("train");
    assert!(acc > 0.9, "accuracy {acc} unexpectedly low");

    let dir = tempfile::tempdir().unwrap();
    let path = dir.path().join("model.json");
    model.save(&path).expect("save");

    let loaded = ModelFile::load(&path).expect("load");
    assert_eq!(loaded.classes, model.classes);
    assert_eq!(loaded.n_features, 123);

    // A sample centred on class B's signal should predict "B".
    let mut probe = vec![0.0f32; 123];
    probe[0] = 10.0;
    assert_eq!(loaded.predict(&probe).unwrap(), "B");
}
