const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const FormData = require('form-data');
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const os = require('os');
const dotenv = require('dotenv');

dotenv.config();

const Prediction = require('./src/models/Prediction');

const app = express();
const PORT = process.env.PORT || 5000;
const PYTHON_API_URL = process.env.PYTHON_API_URL || 'http://127.0.0.1:5001';

// Middleware
app.use(cors());
app.use(express.json());

// Setup Multer for file uploads (Using /tmp for Serverless environments like Vercel)
const uploadDir = os.platform() === 'win32' ? 'uploads/' : '/tmp';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
const upload = multer({ dest: uploadDir });

// MongoDB Connection (Global check for Serverless environments)
let cachedDb = null;
const connectToDatabase = async () => {
    if (cachedDb) return cachedDb;
    
    const db = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/stress-detection', {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
    cachedDb = db;
    return db;
};

// Routes

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

// 2. Upload Audio & Get Prediction
app.post('/api/upload-audio', upload.single('audio'), async (req, res) => {
  try {
    await connectToDatabase();
    
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file uploaded' });
    }

    const filePath = req.file.path;
    const fileName = req.file.originalname;

    // Prepare FormData to send to Python Flask API
    const formData = new FormData();
    formData.append('audio', fs.createReadStream(filePath), fileName);

    // Call Python ML API
    console.log(`Sending file ${fileName} to Python API...`);
    const mlResponse = await axios.post(`${PYTHON_API_URL}/predict`, formData, {
      headers: {
        ...formData.getHeaders(),
      },
    });

    const { prediction, confidenceScore } = mlResponse.data;

    // Save prediction to MongoDB
    const newPrediction = new Prediction({
      fileName,
      prediction,
      confidenceScore
    });

    await newPrediction.save();

    // Clean up temporary local file safely
    fs.unlink(filePath, (err) => {
      if (err) console.error("Error deleting file:", err);
    });

    // Return the response to frontend
    res.json({
      success: true,
      data: newPrediction
    });

  } catch (error) {
    console.error('Error in upload-audio:', error.message);
    if (req.file && fs.existsSync(req.file.path)) {
       fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ success: false, error: 'Internal Server Error', details: error.message });
  }
});

// 3. Get recent predictions
app.get('/api/predictions', async (req, res) => {
  try {
    await connectToDatabase();
    const predictions = await Prediction.find().sort({ createdAt: -1 }).limit(10);
    res.json({ success: true, data: predictions });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});

// For local development
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
