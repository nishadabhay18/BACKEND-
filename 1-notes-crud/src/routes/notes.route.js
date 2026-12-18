const express = require('express')
const NotesController = require('../controllers/notes.controller.js')

const router = express.Router()

// Create
router.post('/create', NotesController.createNoteController)

// Read All
router.get('/allNotes', NotesController.getAllNotesController)

// Read Single
router.get('/:id', NotesController.getSingleNoteController )

// Update
router.put('/:id', NotesController.updateNoteControllerViaPut)

router.put('/:id', NotesController.updateNoteControllerViaPatch)

// Delete
router.delete("/:id", NotesController.deleteNoteController)

module.exports = router