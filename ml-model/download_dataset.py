import os
import zipfile
import subprocess
import shutil

# This script uses Kaggle API to download the dataset.
# The API credentials can be loaded from Kaggle's ~/.kaggle/kaggle.json file
# OR via environment variables KAGGLE_USERNAME and KAGGLE_KEY defined in .env.

import os
from dotenv import load_dotenv

# Load variables from .env file into os.environ
load_dotenv()

DATASET_ID = "ejlok1/toronto-emotional-speech-set-tess"
DOWNLOAD_DIR = "../data"

def download_and_extract():
    os.makedirs(DOWNLOAD_DIR, exist_ok=True)
    
    # Check if already downloaded
    if os.path.exists(os.path.join(DOWNLOAD_DIR, "TESS Toronto emotional speech set data")):
        print("Dataset already exists!")
        return

    print(f"Downloading dataset {DATASET_ID} via Kaggle API...")
    try:
        subprocess.run(["kaggle", "datasets", "download", "-d", DATASET_ID, "-p", DOWNLOAD_DIR], check=True)
        
        zip_file = os.path.join(DOWNLOAD_DIR, "toronto-emotional-speech-set-tess.zip")
        print(f"Extracting {zip_file}...")
        
        with zipfile.ZipFile(zip_file, 'r') as zip_ref:
            zip_ref.extractall(DOWNLOAD_DIR)
            
        print("Extraction complete.")
        os.remove(zip_file)
        print("Zip file removed.")
    except Exception as e:
        print(f"Error downloading dataset. Ensure Kaggle API is configured. {e}")

if __name__ == "__main__":
    download_and_extract()
