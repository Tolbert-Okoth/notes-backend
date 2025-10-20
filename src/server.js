// src/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');


const authRoutes = require('./routes/authRoutes');
const { sequelize } = require('./models'); // expects src/models/index.js exporting { sequelize, ...models }
const notesRouter = require('./routes/notes');
 // expects src/routes/notes.js

const app = express();

// CORS Configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN,
  optionsSuccessStatus: 200
};
// --- Middlewares ---

app.use(cors());
app.use(express.json()); // parse JSON bodies
app.use(express.urlencoded({ extended: true })); // parse form bodies

// Simple request logging (minimal) — helpful in dev
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// --- Health check ---
app.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// --- API routes ---
app.use('/api/notes', notesRouter);
app.use('/api/auth', authRoutes);

// Optional: serve a frontend (if you build and place in /public or /dist)
// const staticDir = path.join(__dirname, '..', 'public');
// app.use(express.static(staticDir));
// app.get('*', (req, res) => res.sendFile(path.join(staticDir, 'index.html')));

// --- Error handler (basic) ---
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// --- Start server after DB connection ---
const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully!');

    // Sync models: in dev this will create tables if they don't exist.
    // Use { alter: true } or migrations for production careful schema changes.
    await sequelize.sync();
    console.log('✅ Sequelize sync complete (tables created if needed).');

    const server = app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });

    // Graceful shutdown
    const shutdown = async () => {
      console.log('Shutting down server...');
      server.close(async (err) => {
        if (err) {
          console.error('Error closing server:', err);
          process.exit(1);
        }
        try {
          await sequelize.close();
          console.log('Database connection closed.');
          process.exit(0);
        } catch (closeErr) {
          console.error('Error closing DB connection:', closeErr);
          process.exit(1);
        }
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);

  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
})();
