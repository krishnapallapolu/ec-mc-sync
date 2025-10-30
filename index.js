const express = require('express');
const connectDB = require('./config/db');

require('dotenv').config();

const app = express();

// Connect Database
connectDB();

app.use(express.json());

// Base routes
app.get('/', (req, res) => {
  res.send('<h1>Welcome to the News API</h1>');
});

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/news', require('./routes/news'));

const PORT = process.env.PORT || 3300;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
