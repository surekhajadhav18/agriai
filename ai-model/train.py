from pathlib import Path

import tensorflow as tf
from tensorflow.keras import layers, models

BASE_DIR = Path(__file__).parent
DATASET_DIR = BASE_DIR / "dataset"
MODEL_DIR = BASE_DIR / "models"
MODEL_PATH = MODEL_DIR / "crop_disease_model.h5"
CHECKPOINT_PATH = MODEL_DIR / "best_crop_disease_model.h5"
METRICS_PATH = MODEL_DIR / "evaluation_metrics.txt"
CONFUSION_MATRIX_PATH = MODEL_DIR / "confusion_matrix.txt"
IMAGE_SIZE = (224, 224)
BATCH_SIZE = 32
EPOCHS = 20


def build_model(class_count):
    return models.Sequential([
        layers.Input(shape=(224, 224, 3)),
        layers.Rescaling(1.0 / 255),
        layers.Conv2D(32, 3, activation="relu", padding="same"),
        layers.BatchNormalization(),
        layers.MaxPooling2D(),
        layers.Conv2D(64, 3, activation="relu", padding="same"),
        layers.BatchNormalization(),
        layers.MaxPooling2D(),
        layers.Conv2D(128, 3, activation="relu", padding="same"),
        layers.BatchNormalization(),
        layers.MaxPooling2D(),
        layers.Conv2D(256, 3, activation="relu", padding="same"),
        layers.BatchNormalization(),
        layers.GlobalAveragePooling2D(),
        layers.Dropout(0.35),
        layers.Dense(128, activation="relu"),
        layers.Dropout(0.25),
        layers.Dense(class_count, activation="softmax"),
    ])


def main():
    if not DATASET_DIR.exists():
        raise SystemExit("dataset/ directory is required")

    train_ds = tf.keras.utils.image_dataset_from_directory(
        DATASET_DIR,
        validation_split=0.2,
        subset="training",
        seed=42,
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
    )
    val_ds = tf.keras.utils.image_dataset_from_directory(
        DATASET_DIR,
        validation_split=0.2,
        subset="validation",
        seed=42,
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
    )

    augmentation = tf.keras.Sequential([
        layers.RandomFlip("horizontal"),
        layers.RandomRotation(0.08),
        layers.RandomZoom(0.1),
        layers.RandomContrast(0.1),
    ])

    class_names = train_ds.class_names
    class_count = len(class_names)
    train_ds = train_ds.map(lambda x, y: (augmentation(x, training=True), y)).prefetch(tf.data.AUTOTUNE)
    val_ds = val_ds.prefetch(tf.data.AUTOTUNE)

    model = build_model(class_count)
    model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
    model.summary()
    MODEL_DIR.mkdir(exist_ok=True)
    callbacks = [
        tf.keras.callbacks.EarlyStopping(monitor="val_accuracy", patience=5, restore_best_weights=True),
        tf.keras.callbacks.ModelCheckpoint(CHECKPOINT_PATH, monitor="val_accuracy", save_best_only=True),
        tf.keras.callbacks.ReduceLROnPlateau(monitor="val_loss", patience=3, factor=0.3),
    ]

    history = model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS, callbacks=callbacks)
    loss, accuracy = model.evaluate(val_ds)

    y_true = []
    y_pred = []
    for images, labels in val_ds:
        predictions = model.predict(images, verbose=0)
        y_true.extend(labels.numpy().tolist())
        y_pred.extend(tf.argmax(predictions, axis=1).numpy().tolist())

    confusion = tf.math.confusion_matrix(y_true, y_pred, num_classes=class_count).numpy()
    METRICS_PATH.write_text(
        f"validation_loss={float(loss):.4f}\n"
        f"validation_accuracy={float(accuracy):.4f}\n"
        f"classes={class_names}\n"
        f"history={history.history}\n",
        encoding="utf-8",
    )
    CONFUSION_MATRIX_PATH.write_text(str(confusion), encoding="utf-8")
    print({"validation_loss": float(loss), "validation_accuracy": float(accuracy)})
    model.save(MODEL_PATH)
    print(f"Saved model to {MODEL_PATH}")


if __name__ == "__main__":
    main()
