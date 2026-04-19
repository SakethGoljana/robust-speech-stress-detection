import torch
import torch.nn as nn
import torch.nn.functional as F

class Attention(nn.Module):
    def __init__(self, hidden_size):
        super(Attention, self).__init__()
        self.attention = nn.Linear(hidden_size, 1)

    def forward(self, lstm_output):
        # lstm_output shape: (batch_size, seq_len, hidden_size)
        attn_weights = F.softmax(self.attention(lstm_output), dim=1) # (batch_size, seq_len, 1)
        # Apply attention weights
        context_vector = torch.sum(attn_weights * lstm_output, dim=1) # (batch_size, hidden_size)
        return context_vector, attn_weights

class StressDetectionModel(nn.Module):
    def __init__(self, input_size, hidden_size=128, lstm_layers=2, num_classes=1, dropout=0.3):
        super(StressDetectionModel, self).__init__()
        
        # 1D CNN for spatial feature extraction across time steps
        self.cnn1 = nn.Conv1d(in_channels=input_size, out_channels=64, kernel_size=3, padding=1)
        self.bn1 = nn.BatchNorm1d(64)
        self.cnn2 = nn.Conv1d(in_channels=64, out_channels=128, kernel_size=3, padding=1)
        self.bn2 = nn.BatchNorm1d(128)
        self.pool = nn.MaxPool1d(kernel_size=2)
        
        # LSTM for temporal sequence learning
        # Output of CNN will be 128 channels
        self.lstm = nn.LSTM(input_size=128, hidden_size=hidden_size, num_layers=lstm_layers, batch_first=True, bidirectional=True, dropout=dropout)
        
        # Attention mechanism
        # Bidirectional LSTM means hidden size is 2 * hidden_size
        self.attention = Attention(hidden_size * 2)
        
        # Fully connected layers
        self.fc1 = nn.Linear(hidden_size * 2, 64)
        self.dropout = nn.Dropout(dropout)
        self.fc2 = nn.Linear(64, num_classes)

    def forward(self, x):
        # x shape: (batch_size, seq_len, features)
        # Convert to (batch_size, features, seq_len) for Conv1d
        x = x.transpose(1, 2)
        
        # CNN block
        x = self.pool(F.relu(self.bn1(self.cnn1(x))))
        x = self.pool(F.relu(self.bn2(self.cnn2(x))))
        
        # Convert back for LSTM: (batch_size, new_seq_len, channels)
        x = x.transpose(1, 2)
        
        # LSTM block
        lstm_out, _ = self.lstm(x)
        
        # Attention block
        context_vector, attn_weights = self.attention(lstm_out)
        
        # classifier block
        out = self.dropout(F.relu(self.fc1(context_vector)))
        out = torch.sigmoid(self.fc2(out)) # Binary classification (0: Not Stressed, 1: Stressed)
        
        return out, attn_weights
