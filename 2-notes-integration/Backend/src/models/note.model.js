const mongoose = require('mongoose')

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        unique: true,
        required: true,

    },
    description: {
        type: String,
        required: true,
        minLength: [20, "Minimum length of description should be atleast 20"],
        maxLength: [50, "Maximum length of description should be atmost 50 characters"],
    }
})

const NoteModel = mongoose.model("notes", noteSchema)

module.exports = NoteModel