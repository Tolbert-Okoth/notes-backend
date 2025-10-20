// src/routes/notes.js
const express = require('express');
const router = express.Router();
const controller = require('../controllers/notesController');

// GET /api/notes
router.get('/', controller.getAllNotes);

// GET /api/notes/:id
router.get('/:id', controller.getNoteById);

// POST /api/notes
router.post('/', controller.createNote);

// PUT /api/notes/:id
router.put('/:id', controller.updateNote);

// DELETE /api/notes/:id
router.delete('/:id', controller.deleteNote);

module.exports = router;

