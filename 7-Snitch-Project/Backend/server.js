import app from './src/app/app.js'
import connectToDB from './src/config/db.js'
import config from './src/config/env.js'

const PORT = config.PORT || 4000

await connectToDB()

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`) 
})