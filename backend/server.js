require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDB } = require('./models');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
const apiRoutes = require('./routes');
app.use('/api', apiRoutes);

// Simple test route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Cafeteria API' });
});

// Port configuration
const PORT = process.env.PORT || 8000;

// Initialize DB and start server
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://127.0.0.1:${PORT}`);
  });
});
