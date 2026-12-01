
// src/server.js

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const musicRoutes = require('./routes/music.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Welcome API
app.get('/', (req, res) => {
  res.send('Welcome to BTS Music Backend!');
});

// Music API routes
app.use('/api/music', musicRoutes);

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
