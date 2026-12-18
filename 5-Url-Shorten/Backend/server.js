import app from './src/app/app.js'
import config from './src/config/config.js'
import connectToDB from './src/config/db.js'

const PORT = config.PORT || 3000

await connectToDB()

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})