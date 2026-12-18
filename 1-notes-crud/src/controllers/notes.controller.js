const NoteModel = require('../models/note.model.js')

const createNoteController = async (req, res) => {

    try {

        const { title, description } = req.body

        const createNote = await NoteModel.create({
            title,
            description
        })

        res.status(201).json({
            message: "Note created successfully",
            createNote
        })

    } catch (err) {

        console.log('Error while creating note', err)

        return res.status(500).json({
            message: err.message
        })
    }
}

const getAllNotesController = async (req, res) => {
    try {
        const allNotes = await NoteModel.find()

        res.status(200).json({
            message: "All notes fetched successfully",
            allNotes
        })
    }
    catch (err) {
        console.log('Error while fetching all Notes', err)

        return res.status(500).json({
            message: err.message
        })
    }
}

const getSingleNoteController = async (req, res) => {
    try {
        const id = req.params.id
        console.log(id)

        const findNote = await NoteModel.findById(id)

        res.status(200).json({
            message: "Note fetched successfully",
            findNote
        })
    }
    catch (err) {
        console.log('Error while fetching single Note', err)
        return res.status(500).json({
            messgae: err.message
        })

    }
}

const updateNoteControllerViaPut = async (req, res) => {
    try {
        let noteId = req.params.id;
        let body = req.body;

        let updatedNote = await NotesModel.findByIdAndUpdate(noteId, body, {
            new: true,
        });

        return res.status(200).json({
            message: "Note updated successfully",
            data: updatedNote,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

const updateNoteControllerViaPatch = async (req, res) => {
    try {
        let noteId = req.params.id;
        let body = req.body;

        let updatedNote = await NotesModel.findByIdAndUpdate(noteId, body, {
            new: true,
        });

        return res.status(200).json({
            message: "Note updated successfully",
            data: updatedNote,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

const deleteNoteController = async (req, res) => {
    try {
        let noteId = req.params.id;

        await NotesModel.findByIdAndDelete(noteId);

        return res.status(200).json({
            message: "Note deleted successfully",
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

module.exports = {
    createNoteController,
    getAllNotesController,
    getSingleNoteController,
    updateNoteControllerViaPut,
    updateNoteControllerViaPatch,
    deleteNoteController,
};