import os
import librosa
import numpy as np
from tqdm import tqdm
from sklearn.model_selection import train_test_split

DATASET_PATH = "../data/TESS Toronto emotional speech set data"
OUTPUT_DIR = "../data/processed"
MAX_LENGTH = 3 # seconds
SAMPLE_RATE = 22050

# Map TESS emotions to Stressed (1) and Not Stressed (0)
# TESS folders are like OAF_angry, YAF_angry, etc.
EMOTION_MAP = {
    'angry': 1,
    'disgust': 1,
    'fear': 1,
    'sad': 1,
    'happy': 0,
    'ps': 0, # pleasant surprise
    'neutral': 0
}

def extract_features(file_path):
    # Load audio
    y, sr = librosa.load(file_path, sr=SAMPLE_RATE, duration=MAX_LENGTH)
    
    # Pad or truncate to ensure consistent length
    target_length = MAX_LENGTH * SAMPLE_RATE
    if len(y) < target_length:
        y = np.pad(y, (0, target_length - len(y)))
    else:
        y = y[:target_length]
        
    # Extract MFCC
    mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=40)
    
    # Extract Chroma
    chroma = librosa.feature.chroma_stft(y=y, sr=sr)
    
    # Extract Mel Spectrogram
    mel = librosa.feature.melspectrogram(y=y, sr=sr)
    
    # Concatenate features
    # shape: (features, time_steps)
    features = np.concatenate((mfcc, chroma, mel), axis=0)
    return features.T # Returns (time_steps, features)

def process_data():
    if not os.path.exists(DATASET_PATH):
        print(f"Dataset path {DATASET_PATH} not found. Did you run download_dataset.py?")
        return
        
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    X = []
    y_labels = []
    
    print("Extracting features from audio files...")
    
    for actor_dir in os.listdir(DATASET_PATH):
        actor_path = os.path.join(DATASET_PATH, actor_dir)
        if not os.path.isdir(actor_path): continue
        
        # Determine emotion from the folder name (e.g. OAF_angry -> angry)
        emotion = actor_dir.split('_')[-1].lower()
        if emotion not in EMOTION_MAP:
            continue
            
        label = EMOTION_MAP[emotion]
        
        for file in tqdm(os.listdir(actor_path), desc=actor_dir):
            if file.endswith(".wav"):
                file_path = os.path.join(actor_path, file)
                try:
                    features = extract_features(file_path)
                    X.append(features)
                    y_labels.append(label)
                except Exception as e:
                    print(f"Error processing {file_path}: {e}")
                    
    X = np.array(X)
    y_labels = np.array(y_labels)
    
    print(f"Extraction complete. Total samples: {len(X)}, Shape: {X.shape}")
    
    # Split into train/test
    X_train, X_test, y_train, y_test = train_test_split(X, y_labels, test_size=0.2, random_state=42)
    
    # Save processed data
    print("Saving processed data...")
    np.save(os.path.join(OUTPUT_DIR, "X_train.npy"), X_train)
    np.save(os.path.join(OUTPUT_DIR, "X_test.npy"), X_test)
    np.save(os.path.join(OUTPUT_DIR, "y_train.npy"), y_train)
    np.save(os.path.join(OUTPUT_DIR, "y_test.npy"), y_test)
    print("Done!")

if __name__ == "__main__":
    process_data()
