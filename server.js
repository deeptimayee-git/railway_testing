const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
 
// Pretty print all JSON responses
app.set('json spaces', 2);
 
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
 
// Routes
app.get('/', (req, res) => {
  res.json({
    welcome_message: 'Hello! 👋 Welcome to My Railway Testing Project',
    about: 'This is my first Node.js API deployed on Railway',
    purpose: 'Learning backend development and deployment',
    my_name: 'Deepti',
    project_type: 'Node.js + Express REST API',
    features: [
      'Basic REST endpoints',
      'JSON responses',
      'Error handling',
      'Railway deployment ready'
    ],
    quick_start: 'Try POST /echo with JSON data to test the API',
    repo: 'https://github.com/yourusername/railway_testing'
  });
});
 
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
 
app.post('/echo', (req, res) => {
  res.json({
    message: 'Received your data!',
    data: req.body,
    timestamp: new Date().toISOString()
  });
});
 
// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});
 
// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Local: http://localhost:${PORT}`);
});