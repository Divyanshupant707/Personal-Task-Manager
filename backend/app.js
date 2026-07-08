const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // Simple health check
  app.get('/', (req, res) => {
    res.json({ status: 'ok', message: 'Task Manager API is running' });
  });

  app.use('/api/tasks', taskRoutes);

  // Fallback 404 handler
  app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  // Generic error handler
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong on the server' });
  });

  return app;
}

module.exports = createApp;
