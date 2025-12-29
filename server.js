// Backend Server for MERN Stack Portfolio
// This is a placeholder for future backend implementation

import express from 'express';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend server is running' });
});

// Placeholder routes
app.get('/api', (req, res) => {
  res.json({ message: 'MERN Stack Portfolio Backend API' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});

