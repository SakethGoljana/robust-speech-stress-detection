import os
import numpy as np
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, TensorDataset
from model import StressDetectionModel

EPOCHS = 20
BATCH_SIZE = 32
LEARNING_RATE = 0.001
PROCESSED_DIR = "../data/processed"
MODEL_SAVE_PATH = "stress_model.pth"

def load_data():
    X_train = np.load(os.path.join(PROCESSED_DIR, "X_train.npy"))
    X_test = np.load(os.path.join(PROCESSED_DIR, "X_test.npy"))
    y_train = np.load(os.path.join(PROCESSED_DIR, "y_train.npy"))
    y_test = np.load(os.path.join(PROCESSED_DIR, "y_test.npy"))
    
    # Convert to PyTorch tensors
    X_train = torch.tensor(X_train, dtype=torch.float32)
    X_test = torch.tensor(X_test, dtype=torch.float32)
    y_train = torch.tensor(y_train, dtype=torch.float32).unsqueeze(1)
    y_test = torch.tensor(y_test, dtype=torch.float32).unsqueeze(1)
    
    train_loader = DataLoader(TensorDataset(X_train, y_train), batch_size=BATCH_SIZE, shuffle=True)
    test_loader = DataLoader(TensorDataset(X_test, y_test), batch_size=BATCH_SIZE, shuffle=False)
    
    input_size = X_train.shape[2] # Number of features
    return train_loader, test_loader, input_size

def train():
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    print(f"Using device: {device}")
    
    train_loader, test_loader, input_size = load_data()
    
    model = StressDetectionModel(input_size=input_size).to(device)
    criterion = nn.BCELoss()
    optimizer = optim.Adam(model.parameters(), lr=LEARNING_RATE)
    
    print("Starting training...")
    for epoch in range(EPOCHS):
        model.train()
        train_loss = 0.0
        correct = 0
        total = 0
        
        for inputs, labels in train_loader:
            inputs, labels = inputs.to(device), labels.to(device)
            
            optimizer.zero_grad()
            outputs, _ = model(inputs)
            loss = criterion(outputs, labels)
            
            loss.backward()
            optimizer.step()
            
            train_loss += loss.item()
            predicted = (outputs > 0.5).float()
            total += labels.size(0)
            correct += (predicted == labels).sum().item()
            
        train_acc = 100 * correct / total
        
        # Validation
        model.eval()
        val_loss = 0.0
        val_correct = 0
        val_total = 0
        with torch.no_grad():
            for inputs, labels in test_loader:
                inputs, labels = inputs.to(device), labels.to(device)
                outputs, _ = model(inputs)
                loss = criterion(outputs, labels)
                
                val_loss += loss.item()
                predicted = (outputs > 0.5).float()
                val_total += labels.size(0)
                val_correct += (predicted == labels).sum().item()
                
        val_acc = 100 * val_correct / val_total
        print(f"Epoch [{epoch+1}/{EPOCHS}] Train Loss: {train_loss/len(train_loader):.4f} Acc: {train_acc:.2f}% | Val Loss: {val_loss/len(test_loader):.4f} Val Acc: {val_acc:.2f}%")
        
    torch.save(model.state_dict(), MODEL_SAVE_PATH)
    print(f"Training Complete. Model saved to {MODEL_SAVE_PATH}")

if __name__ == "__main__":
    if not os.path.exists(PROCESSED_DIR) or not os.listdir(PROCESSED_DIR):
        print("Processed data not found. Creating mock data for demonstration.")
        # Create mock data if dataset not processed
        os.makedirs(PROCESSED_DIR, exist_ok=True)
        X_mock = np.random.rand(100, 130, 168) # 130 timesteps, 168 features
        y_mock = np.random.randint(0, 2, 100)
        np.save(os.path.join(PROCESSED_DIR, "X_train.npy"), X_mock[:80])
        np.save(os.path.join(PROCESSED_DIR, "X_test.npy"), X_mock[80:])
        np.save(os.path.join(PROCESSED_DIR, "y_train.npy"), y_mock[:80])
        np.save(os.path.join(PROCESSED_DIR, "y_test.npy"), y_mock[80:])
        
    train()
