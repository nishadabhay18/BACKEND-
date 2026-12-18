const express = require('express')
const connectToDB = require('../src/config/db.js')
const NoteRoutes = require('./routes/notes.route.js')

const app = express()
app.use(express.json())

connectToDB()

app.use('/notes', NoteRoutes)

app.use('/', (req, res) => {
    res.send('Hello')
})

module.exports = app
