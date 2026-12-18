const express = require('express');
const path = require('path');
const app = express();

// Serve the built React app
app.use(express.static(path.join(__dirname, '..', 'server', 'public')));

// Handle all other routes by serving the React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'server', 'public', 'index.html'));
});

module.exports = app;
